"""
===============================================================================
Roblox 3D Hoodie Studio — Procedural R15 Oversized Streetwear Hoodie Generator
===============================================================================
Compatible with Blender 3.6 LTS, 4.0, 4.1, 4.2 LTS, 4.3+

What this script builds:
  - Sculpted R15-proportioned Oversized Streetwear 3D Hoodie (clean quad topology):
      * Torso shell with bloused waist, dropped shoulders, scooped neckline,
        marked side seams, and distortion-free Front (+front print) / Back UV panels
      * 3D fluted Ribbed Waist Hem with rolled inner edge
      * Conformal 3D Kangaroo Pocket with angled hand-entry openings & inner backing
      * Relaxed Dropped-Shoulder Sleeves with subtle elbow crease & wrist gather
      * 3D fluted Ribbed Wrist Cuffs with rolled inner return
      * BOTH Sculpted 3D Hood states:
          - Hood Down (plush collar + multi-folded back drape with inner lining)
          - Hood Up   (double-walled structured hood + rolled rim + inner lining)
      * Organic Hanging Drawstrings, Metallic Grommet Eyelets & Aglet Tips
  - Real Roblox R15 Upper-Body Armature (`Roblox_R15_Armature`) with 9 R15 joints
    and smooth automatic anatomical Vertex Groups / skin weights (Pose Mode ready!)
  - Optional Roblox Layered Clothing Cages (`Hoodie_InnerCage` & `Hoodie_OuterCage`)
  - Optional stylized Roblox R15 Reference Mannequin (for proportion & fit check)
  - Procedural PBR Heavyweight Cotton Fleece / Rib / Metal Shader Node Trees
  - Optional 3-Point Studio Lighting & Turntable Camera for instant Eevee/Cycles preview

How to use in Blender:
  1. Open Blender (3.6+ or 4.x).
  2. Switch to the "Scripting" workspace -> Click "Open" -> select this file
     (or click "New" and paste this script).
  3. Customize CONFIG below (colors, hood_up, R15 armature, cages, export flags).
  4. Click "Run Script" (Alt + P).
  5. Switch viewport shading to "Material Preview" or "Rendered" — or select
     `Roblox_R15_Armature` and enter **Pose Mode** (Ctrl + Tab) to test bending!

Exporting to Roblox Studio (UGC Accessory / Layered Clothing):
  - Roblox UGC triangle budget: <= 4,000 tris for classic rigid Accessories, or
    higher cage-wrapped budgets for Layered Clothing. Set SUBSURF_VIEWPORT = 0
    and GRID_DETAIL = "UGC" when exporting strict rigid UGC.
  - Uncomment either `export_roblox_glb(...)` or `export_roblox_fbx(...)` inside
    `main()` below, OR export manually via:
      File -> Export -> glTF 2.0 (.glb)  [Include: Selected Objects, +Y Up, Skinning ON]
      File -> Export -> FBX (.fbx)       [Apply Scalings: FBX Units Scale, Add Leaf Bones OFF]
===============================================================================
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector


# =============================================================================
# USER CONFIGURATION
# =============================================================================

# Garment silhouette style:
#   "hoodie"      -> Pullover Hoodie (kangaroo pocket, drawstrings, Hood Down & Up)
#   "crewneck"    -> Crewneck Sweatshirt (ribbed crewneck collar, hoodless, clean front)
#   "jacket-hood" -> Zip Hooded Jacket (center metallic zipper + pull, split pockets, hood)
#   "jacket"      -> Bomber Jacket (stand ribbed bomber collar, center zipper + pull, split pockets)
#   "cloak-hood"  -> Hooded Long Cloak (flared A-line coat, wide open sleeves, full zipper trim, deep hood)
#   "cloak"       -> High-Collar Cloak (flared A-line coat, wide open sleeves, full zipper trim, tall stand collar)
GARMENT_TYPE = "hoodie"

# Detail tier preset:
#   "UGC_4K"    -> Strictly <= 3,800 triangles (Roblox Marketplace UGC 4,000-tri cap!),
#                  joined into a single skinned `Roblox_Hoodie_UGC` mesh by default!
#   "STUDIO_HD" -> High-poly (~30K tris) separate components + Subdivision for hero renders.
DETAIL_MODE = "UGC_4K"

DETAIL_PRESETS = {
    "UGC_4K": {
        "torso_nu": 28,
        "torso_nv": 12,
        "neck_nu": 14,
        "neck_nv": 2,
        "waist_nu": 24,
        "waist_nv": 5,
        "waist_flutes": 0,
        "pocket_nu": 12,
        "pocket_nv": 7,
        "pocket_in_nu": 4,
        "pocket_in_nv": 3,
        "split_pocket_nu": 6,
        "split_pocket_nv": 6,
        "split_pocket_in_nu": 3,
        "split_pocket_in_nv": 3,
        "rib_collar_nu": 22,
        "rib_collar_nv": 6,
        "bomber_collar_nu": 22,
        "bomber_collar_nv": 7,
        "rib_collar_flutes": 0,
        "zip_tape_nu": 4,
        "zip_tape_nv": 12,
        "zip_track_nu": 3,
        "zip_track_nv": 12,
        "zip_teeth_wave": False,
        "cloak_nu": 28,
        "cloak_nv": 17,
        "cloak_hem_nu": 24,
        "cloak_hem_nv": 3,
        "cloak_sleeve_nu": 13,
        "cloak_sleeve_nv": 15,
        "cloak_cuff_lin_nv": 3,
        "cloak_zip_tape_nv": 16,
        "cloak_zip_track_nv": 16,
        "high_collar_nu": 22,
        "high_collar_nv": 8,
        "sleeve_nu": 13,
        "sleeve_nv": 14,
        "cuff_nu": 13,
        "cuff_nv": 4,
        "cuff_flutes": 0,
        "hd_collar_nu": 18,
        "hd_collar_nv": 6,
        "hd_drape_nu": 16,
        "hd_drape_nv": 13,
        "hu_nu": 18,
        "hu_outer": 7,
        "hu_rim": 3,
        "hu_inner": 6,
        "hu_skirt_nu": 16,
        "hu_skirt_nv": 3,
        "grom_maj": 10,
        "grom_min": 4,
        "cord_nu": 6,
        "cord_steps": 11,
        "aglet_segs": 8,
        "aglet_bevel": False,
        "subsurf_vp": 0,
        "subsurf_rn": 0,
        "join_single_mesh": True,
    },
    "STUDIO_HD": {
        "torso_nu": 64,
        "torso_nv": 28,
        "neck_nu": 36,
        "neck_nv": 6,
        "waist_nu": 72,
        "waist_nv": 14,
        "waist_flutes": 56,
        "pocket_nu": 30,
        "pocket_nv": 18,
        "pocket_in_nu": 14,
        "pocket_in_nv": 10,
        "split_pocket_nu": 16,
        "split_pocket_nv": 16,
        "split_pocket_in_nu": 8,
        "split_pocket_in_nv": 8,
        "rib_collar_nu": 56,
        "rib_collar_nv": 14,
        "bomber_collar_nu": 56,
        "bomber_collar_nv": 16,
        "rib_collar_flutes": 44,
        "zip_tape_nu": 6,
        "zip_tape_nv": 32,
        "zip_track_nu": 5,
        "zip_track_nv": 64,
        "zip_teeth_wave": True,
        "cloak_nu": 64,
        "cloak_nv": 42,
        "cloak_hem_nu": 64,
        "cloak_hem_nv": 8,
        "cloak_sleeve_nu": 32,
        "cloak_sleeve_nv": 34,
        "cloak_cuff_lin_nv": 8,
        "cloak_zip_tape_nv": 48,
        "cloak_zip_track_nv": 96,
        "high_collar_nu": 48,
        "high_collar_nv": 16,
        "sleeve_nu": 32,
        "sleeve_nv": 34,
        "cuff_nu": 40,
        "cuff_nv": 12,
        "cuff_flutes": 28,
        "hd_collar_nu": 44,
        "hd_collar_nv": 14,
        "hd_drape_nu": 44,
        "hd_drape_nv": 32,
        "hu_nu": 48,
        "hu_outer": 18,
        "hu_rim": 6,
        "hu_inner": 14,
        "hu_skirt_nu": 40,
        "hu_skirt_nv": 8,
        "grom_maj": 24,
        "grom_min": 10,
        "cord_nu": 10,
        "cord_steps": 26,
        "aglet_segs": 16,
        "aglet_bevel": True,
        "subsurf_vp": 1,
        "subsurf_rn": 2,
        "join_single_mesh": False,
    },
}

CONFIG = {
    # Clear existing scene objects before generating
    "CLEAR_SCENE": True,

    # Garment style ("hoodie" | "crewneck" | "jacket-hood" | "jacket" | "cloak-hood" | "cloak")
    "GARMENT_TYPE": GARMENT_TYPE,

    # Detail mode ("UGC_4K" <= 3,800 tris single mesh | "STUDIO_HD" high-poly + Subsurf)
    "DETAIL_MODE": DETAIL_MODE,

    # Hood state visible on generation
    "HOOD_UP_DEFAULT": False,

    # Include stylized Roblox R15 proportion reference mannequin
    "INCLUDE_MANNEQUIN": True,

    # Build real Roblox R15 Armature + automatic smooth anatomical Vertex Groups
    "INCLUDE_R15_ARMATURE": True,
    "WEIGHT_SMOOTHNESS": 0.55,  # 0.10 (crisp joints) .. 1.00 (extra-soft fabric bend)

    # Generate Roblox Layered Clothing Cages (Hoodie_InnerCage & Hoodie_OuterCage)
    "INCLUDE_LAYERED_CAGES": True,
    "SHOW_CAGES_BY_DEFAULT": False,

    # Add 3-point studio lighting + hero camera for immediate preview
    "CREATE_STUDIO_SCENE": True,

    # Run Blender's Smart UV Project on auxiliary parts (Torso & Sleeves already
    # receive tailored distortion-free seam UVs directly in bmesh!)
    "SMART_UV_AUX_PARTS": False,

    # Colorway (Default: Obsidian Cyber — hex strings or sRGB tuples)
    "COLORS": {
        "body": "#14161f",
        "sleeve": "#14161f",
        "rib": "#0e1017",
        "lining": "#4f46e5",
        "pocket": "#181b26",
        "drawstring": "#e2e8f0",
        "metal": "#d4d8e2",
        "mannequin": "#686e7d",
        "mannequin_accent": "#414652",
    },

    "FABRIC_ROUGHNESS": 0.84,

    # Optional automatic export on script run (set path or keep None to skip)
    # Example: r"C:\Projact\roblox-3d-hoodie\roblox_hoodie_export.glb"
    "AUTO_EXPORT_GLB_PATH": None,
    "AUTO_EXPORT_FBX_PATH": None,
}


# =============================================================================
# MATH & COORDINATE HELPERS
# =============================================================================
# Three.js (X right, Y up, Z front) -> Blender (X right, -Y front, Z up)
# Determinant = +1 (exact +90 deg X rotation), preserving outward winding!

def to_blender(x: float, y: float, z: float) -> Vector:
    """Converts Three.js (x, y_up, z_front) coordinates to Blender (X, Y_back, Z_up)."""
    return Vector((x, -z, y))


def clamp(v: float, lo: float, hi: float) -> float:
    return lo if v < lo else (hi if v > hi else v)


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def smoothstep(e0: float, e1: float, x: float) -> float:
    t = clamp((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def sgn_pow(val: float, exp: float) -> float:
    return (-1.0 if val < 0.0 else 1.0) * (abs(val) ** exp)


def superellipse(theta: float, a: float, b: float, n: float):
    c = math.cos(theta)
    s = math.sin(theta)
    exp = 2.0 / n
    return a * sgn_pow(c, exp), b * sgn_pow(s, exp)


def hex_to_linear_rgba(hex_str: str, alpha: float = 1.0):
    """Converts an sRGB '#RRGGBB' hex string into Blender scene-linear RGBA."""
    h = hex_str.lstrip("#")
    r_s, g_s, b_s = (int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))

    def srgb_to_lin(c: float) -> float:
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    return (srgb_to_lin(r_s), srgb_to_lin(g_s), srgb_to_lin(b_s), alpha)


def catmull_rom_vec3(points, t: float) -> Vector:
    """Evaluates a smooth open Catmull-Rom spline over a list of Vector points."""
    n_seg = len(points) - 1
    f = clamp(t, 0.0, 1.0) * n_seg
    idx = min(n_seg - 1, int(math.floor(f)))
    u = f - idx
    p0 = points[max(0, idx - 1)]
    p1 = points[idx]
    p2 = points[min(n_seg, idx + 1)]
    p3 = points[min(n_seg, idx + 2)]
    u2 = u * u
    u3 = u2 * u
    return 0.5 * (
        (2.0 * p1)
        + (-p0 + p2) * u
        + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * u2
        + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * u3
    )


def catmull_rom_2d(keys, t: float):
    n_seg = len(keys) - 1
    f = clamp(t, 0.0, 1.0) * n_seg
    idx = min(n_seg - 1, int(math.floor(f)))
    u = f - idx
    p0 = keys[max(0, idx - 1)]
    p1 = keys[idx]
    p2 = keys[min(n_seg, idx + 1)]
    p3 = keys[min(n_seg, idx + 2)]
    u2 = u * u
    u3 = u2 * u
    out = []
    for k in (0, 1):
        val = 0.5 * (
            2.0 * p1[k]
            + (-p0[k] + p2[k]) * u
            + (2.0 * p0[k] - 5.0 * p1[k] + 4.0 * p2[k] - p3[k]) * u2
            + (-p0[k] + 3.0 * p1[k] - 3.0 * p2[k] + p3[k]) * u3
        )
        out.append(val)
    return out[0], out[1]


# =============================================================================
# BLENDER SCENE, COLLECTION & BMESH UTILITIES
# =============================================================================

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def get_or_create_collection(name: str, parent=None):
    if name in bpy.data.collections:
        col = bpy.data.collections[name]
    else:
        col = bpy.data.collections.new(name)
        target = parent if parent is not None else bpy.context.scene.collection
        target.children.link(col)
    return col


def link_object_to_collection(obj, collection):
    for col in list(obj.users_collection):
        col.objects.unlink(obj)
    collection.objects.link(obj)


def set_smooth_shading(obj):
    if obj.type != "MESH" or not obj.data:
        return
    for poly in obj.data.polygons:
        poly.use_smooth = True


def add_subsurf_modifier(obj, levels: int, render_levels: int):
    if levels <= 0 and render_levels <= 0:
        return
    mod = obj.modifiers.new(name="Subdivision", type="SUBSURF")
    mod.levels = levels
    mod.render_levels = render_levels
    mod.uv_smooth = "PRESERVE_BOUNDARIES"


def build_quad_grid_object(
    name: str,
    nu: int,
    nv: int,
    eval_fn,
    collection,
    materials=None,
    flip_winding: bool = False,
    wrap_u: bool = False,
    mat_index_fn=None,
    seam_cols=None,
):
    """
    Constructs a clean all-quad mesh object with explicit per-loop UV coordinates,
    optional multi-material slot assignment, and optional UV seam marking.

    eval_fn(i, j, nu, nv) -> (x_three, y_three, z_three, u, v)
    """
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    collection.objects.link(obj)

    if materials:
        if isinstance(materials, (list, tuple)):
            for mat in materials:
                mesh.materials.append(mat)
        else:
            mesh.materials.append(materials)

    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    # Allocate vertex grid (reuse column 0 when wrap_u=True for watertight topology!)
    col_count = nu if wrap_u else (nu + 1)
    verts = [[None] * col_count for _ in range(nv + 1)]
    uv_grid = [[(0.0, 0.0)] * (nu + 1) for _ in range(nv + 1)]

    for j in range(nv + 1):
        for i in range(nu + 1):
            x, y, z, u, v = eval_fn(i, j, nu, nv)
            uv_grid[j][i] = (u, v)
            if wrap_u and i == nu:
                continue
            verts[j][i] = bm.verts.new(to_blender(x, y, z))

    bm.verts.ensure_lookup_table()
    seam_set = set(seam_cols or [])

    for j in range(nv):
        for i in range(nu):
            i_next = (i + 1) % nu if wrap_u else (i + 1)
            v00 = verts[j][i]
            v10 = verts[j][i_next]
            v11 = verts[j + 1][i_next]
            v01 = verts[j + 1][i]

            # Skip degenerate collapsed poles cleanly
            uv_quad = [uv_grid[j][i], uv_grid[j][i + 1], uv_grid[j + 1][i + 1], uv_grid[j + 1][i]]
            quad_v = [v00, v10, v11, v01]
            if flip_winding:
                quad_v = [v00, v01, v11, v10]
                uv_quad = [uv_grid[j][i], uv_grid[j + 1][i], uv_grid[j + 1][i + 1], uv_grid[j][i + 1]]

            # Deduplicate consecutive vertices if pole radius == 0
            clean_v = []
            clean_uv = []
            for vv, uvv in zip(quad_v, uv_quad):
                if vv not in clean_v:
                    clean_v.append(vv)
                    clean_uv.append(uvv)

            if len(clean_v) < 3:
                continue

            try:
                face = bm.faces.new(clean_v)
            except ValueError:
                continue

            face.smooth = True
            if mat_index_fn is not None:
                face.material_index = mat_index_fn(i, j, nu, nv)

            for loop, uvv in zip(face.loops, clean_uv):
                loop[uv_layer].uv = uvv

    # Mark clean UV seams along specified columns (e.g. hoodie side seams / underarm seam)
    if seam_set:
        bm.edges.ensure_lookup_table()
        for j in range(nv):
            for col_i in seam_set:
                col_idx = col_i % col_count
                v_a = verts[j][col_idx]
                v_b = verts[j + 1][col_idx]
                edge = bm.edges.get((v_a, v_b))
                if edge is not None:
                    edge.seam = True

    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()

    set_smooth_shading(obj)
    return obj


# =============================================================================
# PBR HEAVYWEIGHT COTTON FLEECE & HARDWARE SHADER NODE TREES
# =============================================================================

def set_bsdf_input(bsdf, candidate_names, value):
    """Sets a Principled BSDF socket safely across Blender 3.6 and Blender 4.x."""
    for name in candidate_names:
        if name in bsdf.inputs:
            sock = bsdf.inputs[name]
            if sock.type == "RGBA" and isinstance(value, (int, float)):
                sock.default_value = (value, value, value, 1.0)
            elif sock.type == "VALUE" and isinstance(value, (tuple, list)):
                sock.default_value = float(value[0])
            else:
                sock.default_value = value
            return sock
    return None


def create_fleece_material(
    name: str,
    hex_color: str,
    roughness: float = 0.84,
    ribbed: bool = False,
    add_graphic_slot: bool = False,
    weave_scale: float = 180.0,
    bump_strength: float = 0.16,
):
    """
    Creates a realistic procedural Heavyweight French Terry / Cotton Fleece PBR material.
    Includes diagonal knit micro-weave bump, subtle roughness variation, and cotton sheen.
    """
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    nodes.clear()

    out = nodes.new("ShaderNodeOutputMaterial")
    out.location = (680, 0)

    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (340, 0)
    links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    base_rgba = hex_to_linear_rgba(hex_color)
    sheen_rgba = tuple(min(1.0, c * 1.45 + 0.06) for c in base_rgba[:3]) + (1.0,)

    set_bsdf_input(bsdf, ["Base Color"], base_rgba)
    set_bsdf_input(bsdf, ["Metallic"], 0.0)
    set_bsdf_input(bsdf, ["Roughness"], roughness)
    set_bsdf_input(bsdf, ["Specular IOR Level", "Specular"], 0.28)
    set_bsdf_input(bsdf, ["Sheen Weight", "Sheen"], 0.45)
    set_bsdf_input(bsdf, ["Sheen Roughness"], 0.72)
    set_bsdf_input(bsdf, ["Sheen Tint"], sheen_rgba)

    # Texture coordinates (UV-driven so weave aligns naturally with garment grain)
    tex_coord = nodes.new("ShaderNodeTexCoord")
    tex_coord.location = (-780, -180)

    mapping = nodes.new("ShaderNodeMapping")
    mapping.location = (-580, -180)
    links.new(tex_coord.outputs["UV"], mapping.inputs["Vector"])

    # Knit / Ribbed weave pattern
    wave = nodes.new("ShaderNodeTexWave")
    wave.location = (-340, -120)
    wave.wave_type = "BANDS"
    wave.bands_direction = "X" if ribbed else "DIAGONAL"
    wave.wave_profile = "SIN"
    wave.inputs["Scale"].default_value = 34.0 if ribbed else weave_scale * 0.38
    wave.inputs["Distortion"].default_value = 0.8 if ribbed else 1.8
    wave.inputs["Detail"].default_value = 3.0
    links.new(mapping.outputs["Vector"], wave.inputs["Vector"])

    # Secondary fine cotton fiber noise
    noise = nodes.new("ShaderNodeTexNoise")
    noise.location = (-340, -380)
    noise.inputs["Scale"].default_value = weave_scale
    noise.inputs["Detail"].default_value = 6.0
    noise.inputs["Roughness"].default_value = 0.65
    links.new(mapping.outputs["Vector"], noise.inputs["Vector"])

    # Combine knit wave + fiber micro-noise for Bump height
    mix_bump = nodes.new("ShaderNodeMath")
    mix_bump.operation = "MULTIPLY_ADD"
    mix_bump.location = (-90, -240)
    mix_bump.inputs[1].default_value = 0.55 if not ribbed else 0.78
    links.new(wave.outputs["Fac"], mix_bump.inputs[0])
    links.new(noise.outputs["Fac"], mix_bump.inputs[2])

    bump = nodes.new("ShaderNodeBump")
    bump.location = (120, -240)
    bump.inputs["Strength"].default_value = bump_strength
    bump.inputs["Distance"].default_value = 0.004
    links.new(mix_bump.outputs["Value"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    # Subtle fabric roughness micro-variation
    rough_map = nodes.new("ShaderNodeMapRange")
    rough_map.location = (80, -40)
    rough_map.inputs["From Min"].default_value = 0.0
    rough_map.inputs["From Max"].default_value = 1.0
    rough_map.inputs["To Min"].default_value = clamp(roughness - 0.08, 0.2, 0.98)
    rough_map.inputs["To Max"].default_value = clamp(roughness + 0.07, 0.25, 1.0)
    links.new(noise.outputs["Fac"], rough_map.inputs["Value"])
    links.new(rough_map.outputs["Result"], bsdf.inputs["Roughness"])

    # Optional ready-to-plug Image Texture slot for custom Front/Back graphic decals!
    if add_graphic_slot:
        base_col_node = nodes.new("ShaderNodeRGB")
        base_col_node.location = (-340, 260)
        base_col_node.outputs[0].default_value = base_rgba

        img_node = nodes.new("ShaderNodeTexImage")
        img_node.location = (-340, 80)
        img_node.label = "Drop Front/Back Graphic PNG Here"
        img_node.extension = "CLIP"
        links.new(tex_coord.outputs["UV"], img_node.inputs["Vector"])

        # Subtle weave color darkening baked into diffuse
        mix_weave = nodes.new("ShaderNodeMix") if bpy.app.version >= (3, 4, 0) else None
        if mix_weave is not None:
            mix_weave.data_type = "RGBA"
            mix_weave.blend_type = "MULTIPLY"
            mix_weave.location = (80, 180)
            mix_weave.inputs["Factor"].default_value = 0.10
            links.new(base_col_node.outputs["Color"], mix_weave.inputs[6])
            links.new(wave.outputs["Color"], mix_weave.inputs[7])
            links.new(mix_weave.outputs[2], bsdf.inputs["Base Color"])
        else:
            links.new(base_col_node.outputs["Color"], bsdf.inputs["Base Color"])

    return mat


def create_metal_material(name: str, hex_color: str):
    """Creates brushed satin chrome/gunmetal hardware material for grommets & aglets."""
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        set_bsdf_input(bsdf, ["Base Color"], hex_to_linear_rgba(hex_color))
        set_bsdf_input(bsdf, ["Metallic"], 0.90)
        set_bsdf_input(bsdf, ["Roughness"], 0.24)
    return mat


def create_mannequin_material(name: str, hex_color: str, roughness: float = 0.50):
    """Creates sleek satin studio clay/graphite material for the R15 reference dummy."""
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        set_bsdf_input(bsdf, ["Base Color"], hex_to_linear_rgba(hex_color))
        set_bsdf_input(bsdf, ["Metallic"], 0.08)
        set_bsdf_input(bsdf, ["Roughness"], roughness)
    return mat


# =============================================================================
# SCULPTED HOODIE SURFACE EVALUATORS (MATCHING WEB VIEWER PROPORTIONS)
# =============================================================================

def eval_torso_surface(theta: float, v: float):
    vc = clamp(v, 0.0, 1.0)
    sin_t = math.sin(theta)
    cos_t = math.cos(theta)

    blouse_rise = smoothstep(0.0, 0.16, vc)
    upper_broaden = smoothstep(0.16, 0.76, vc)
    hem_pillow = math.sin(clamp(vc / 0.14, 0.0, 1.0) * math.pi) * 0.013

    a = 0.428 + 0.032 * blouse_rise + 0.022 * upper_broaden + hem_pillow
    b = 0.266 + 0.026 * blouse_rise - 0.010 * upper_broaden + hem_pillow * 0.85
    n = 2.68

    if vc <= 0.76:
        y = 0.955 + (vc / 0.76) * 0.585
    else:
        p = (vc - 0.76) / 0.24
        ang = p * math.pi * 0.5
        a = lerp(0.184, 0.482, math.cos(ang) ** 0.72)
        b = lerp(0.172, 0.282, math.cos(ang) ** 0.82)
        n = lerp(2.68, 2.05, smoothstep(0.15, 0.95, p))

        front_factor = max(0.0, sin_t) ** 1.65
        side_drop = (abs(cos_t) ** 2.0) * math.sin(p * math.pi) * 0.022
        collar_h = 1.672 - 0.068 * front_factor
        y = 1.540 + (collar_h - 1.540) * math.sin(ang) - side_drop

    x, z = superellipse(theta, a, b, n)

    chest_env = math.exp(-(((vc - 0.56) / 0.23) ** 2))
    back_env = math.exp(-(((vc - 0.60) / 0.23) ** 2))
    z += 0.015 * (max(0.0, sin_t) ** 2.0) * chest_env
    z -= 0.011 * (max(0.0, -sin_t) ** 2.0) * back_env

    drape_env = (1.0 - smoothstep(0.0, 0.44, vc)) ** 1.45
    side_bias = 0.22 + 0.78 * (abs(cos_t) ** 1.4)
    drape_wave = (
        math.sin(theta * 5.0 + 0.35) * 0.0052 + math.cos(theta * 8.0 - 0.5) * 0.0024
    ) * drape_env * side_bias
    r_len = math.hypot(x, z) or 1.0
    x += (x / r_len) * drape_wave
    z += (z / r_len) * drape_wave

    shoulder_full = math.exp(-(((vc - 0.74) / 0.10) ** 2)) * (abs(cos_t) ** 3.0)
    x += (-1.0 if x < 0.0 else 1.0) * shoulder_full * 0.008

    return x, y, z


def torso_normal_three(theta: float, v: float):
    eps = 0.0025
    vc = clamp(v, eps, 1.0 - eps)
    p_t1 = Vector(eval_torso_surface(theta + eps, vc))
    p_t0 = Vector(eval_torso_surface(theta - eps, vc))
    p_v1 = Vector(eval_torso_surface(theta, vc + eps))
    p_v0 = Vector(eval_torso_surface(theta, vc - eps))
    # (-dP/dtheta) x (dP/dv) points outward
    n = (p_t0 - p_t1).cross(p_v1 - p_v0)
    if n.length > 1e-8:
        n.normalize()
    return n


def sample_front_torso_at_x(x_target: float, v_torso: float):
    lo, hi = 0.04, math.pi - 0.04
    for _ in range(12):
        mid = 0.5 * (lo + hi)
        px, _, _ = eval_torso_surface(mid, v_torso)
        if px > x_target:
            lo = mid
        else:
            hi = mid
    theta = 0.5 * (lo + hi)
    pt = Vector(eval_torso_surface(theta, v_torso))
    nrm = torso_normal_three(theta, v_torso)
    return pt, nrm


# =============================================================================
# HOODIE COMPONENT BUILDERS
# =============================================================================

def build_torso(col, mats, dcfg: dict):
    """
    Builds the sculpted watertight torso shell with Front/Back material slots,
    marked side UV seams, and exact split per-loop UVs across the seams so
    Front (+Z) and Back (-Z) graphics map right-side-up with zero seam stretch.
    """
    nu = dcfg["torso_nu"]
    if nu % 2 != 0:
        nu += 1
    nv = dcfg["torso_nv"]
    half_nu = nu // 2
    a_ref = 0.472
    y_min, y_max = 0.955, 1.668

    mesh = bpy.data.meshes.new("Hoodie_Torso")
    torso = bpy.data.objects.new("Hoodie_Torso", mesh)
    col.objects.link(torso)
    mesh.materials.append(mats["front"])
    mesh.materials.append(mats["back"])

    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    # Single watertight vertex grid: column i wraps smoothly around circumference
    # i = 0 -> θ = π (-X right seam), i = half_nu -> θ = 0 (+X left seam)
    verts = [[None] * nu for _ in range(nv + 1)]
    coords = [[(0.0, 0.0, 0.0)] * (nu + 1) for _ in range(nv + 1)]

    for j in range(nv + 1):
        v_param = j / nv
        for i in range(nu + 1):
            if i <= half_nu:
                t = i / half_nu
                theta = math.pi * (1.0 - t)
            else:
                t = (i - half_nu) / half_nu
                theta = math.pi * (2.0 - t)
            x, y, z = eval_torso_surface(theta, v_param)
            coords[j][i] = (x, y, z)
            if i < nu:
                verts[j][i] = bm.verts.new(to_blender(x, y, z))

    def panel_uv(is_front: bool, local_col: int, j_row: int):
        t = local_col / half_nu
        g_col = local_col if is_front else (half_nu + local_col)
        x, y, _z = coords[j_row][g_col]
        if is_front:
            u = clamp(0.5 + 0.40 * (x / a_ref) + 0.10 * (2.0 * t - 1.0), 0.001, 0.999)
        else:
            u = clamp(0.5 - 0.40 * (x / a_ref) + 0.10 * (2.0 * t - 1.0), 0.001, 0.999)
        v_uv = clamp((y - y_min) / (y_max - y_min), 0.001, 0.999)
        return (u, v_uv)

    for j in range(nv):
        for i in range(nu):
            is_front = i < half_nu
            local_i = i if is_front else (i - half_nu)
            i_next = (i + 1) % nu
            face = bm.faces.new((verts[j][i], verts[j][i_next], verts[j + 1][i_next], verts[j + 1][i]))
            face.smooth = True
            face.material_index = 0 if is_front else 1
            uvs_quad = (
                panel_uv(is_front, local_i, j),
                panel_uv(is_front, local_i + 1, j),
                panel_uv(is_front, local_i + 1, j + 1),
                panel_uv(is_front, local_i, j + 1),
            )
            for loop, uvv in zip(face.loops, uvs_quad):
                loop[uv_layer].uv = uvv

    # Mark clean UV seams along left & right side seams (columns 0 and half_nu)
    bm.edges.ensure_lookup_table()
    for j in range(nv):
        for seam_col in (0, half_nu):
            edge = bm.edges.get((verts[j][seam_col], verts[j + 1][seam_col]))
            if edge is not None:
                edge.seam = True

    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    set_smooth_shading(torso)

    # Inner neck throat liner
    def eval_liner(i, j, n_u, n_v):
        t = i / n_u
        theta = (1.0 - t) * math.tau
        vf = j / n_v
        tx, ty, tz = eval_torso_surface(theta, 1.0)
        sc = lerp(0.86, 0.985, vf)
        return tx * sc, ty - (1.0 - vf) * 0.085, tz * sc, t * 2.0, vf

    liner = build_quad_grid_object(
        "Hoodie_NeckLiner",
        dcfg["neck_nu"],
        dcfg["neck_nv"],
        eval_liner,
        col,
        materials=mats["lining"],
        flip_winding=True,
        wrap_u=True,
    )
    return torso, liner


def build_waist_rib(col, mats, dcfg: dict):
    nu = dcfg["waist_nu"]
    nv = dcfg["waist_nv"]
    rib_count = dcfg["waist_flutes"]

    def eval_fn(i, j, n_u, n_v):
        t = i / n_u
        theta = (1.0 - t) * math.tau
        vf = j / n_v

        if vf < 0.25:
            p = vf / 0.25
            ang = p * math.pi * 0.5
            a = lerp(0.365, 0.398, math.sin(ang))
            b = lerp(0.220, 0.246, math.sin(ang))
            y = lerp(0.892, 0.856, 1.0 - math.cos(ang))
            flute_amp = 0.0012 * p
        else:
            p = (vf - 0.25) / 0.75
            ease = smoothstep(0.0, 1.0, p)
            a = lerp(0.398, 0.431, ease) + math.sin(p * math.pi) * 0.004
            b = lerp(0.246, 0.268, ease) + math.sin(p * math.pi) * 0.003
            y = lerp(0.856, 0.972, p)
            flute_amp = 0.0042 * math.sin(clamp(p * 1.05, 0.0, 1.0) * math.pi * 0.95)

        sx, sz = superellipse(theta, a, b, 2.68)
        flute = math.cos(theta * rib_count) * flute_amp if rib_count > 0 else 0.0
        r = math.hypot(sx, sz) or 1.0
        return sx + (sx / r) * flute, y, sz + (sz / r) * flute, t * 2.0, vf

    return build_quad_grid_object(
        "Hoodie_WaistRib",
        nu,
        nv,
        eval_fn,
        col,
        materials=mats["rib"],
        flip_winding=False,
        wrap_u=True,
        seam_cols=[0],
    )


def build_kangaroo_pocket(col, mats, dcfg: dict):
    v_min, v_max = 0.025, 0.332

    def half_w(vf: float) -> float:
        return lerp(0.264, 0.168, smoothstep(0.22, 0.96, vf))

    nu = dcfg["pocket_nu"]
    nv = dcfg["pocket_nv"]

    def eval_pouch(i, j, n_u, n_v):
        uf = i / n_u
        vf = j / n_v
        lip_return = 0.0
        if uf < 0.08:
            p = uf / 0.08
            u_s = -1.0 + (1.0 - p) * 0.06
            lip_return = 1.0 - p
        elif uf > 0.92:
            p = (uf - 0.92) / 0.08
            u_s = 1.0 - p * 0.06
            lip_return = p
        else:
            u_s = ((uf - 0.08) / 0.84) * 2.0 - 1.0

        v_torso = lerp(v_min, v_max, vf)
        pt, nrm = sample_front_torso_at_x(u_s * half_w(vf), v_torso)

        opening = smoothstep(0.16, 0.34, vf) * (1.0 - smoothstep(0.90, 1.0, vf))
        edge_prox = smoothstep(0.68, 1.0, abs(u_s))
        vert_env = math.sin(clamp(vf, 0.0, 1.0) * math.pi)
        horiz_full = 0.62 + 0.38 * math.cos(u_s * math.pi * 0.5)

        belly = 0.036 * (vert_env ** 0.62) * horiz_full
        lift = 0.022 * opening * edge_prox
        sink = -0.003 * (1.0 - smoothstep(0.0, 0.06, vf) * (1.0 - smoothstep(0.94, 1.0, vf)))
        offset = belly + lift + sink

        if lip_return > 0.0:
            offset = max(0.002, offset - lip_return * (0.024 * opening + 0.016 * (1.0 - opening)))

        p_out = pt + nrm * offset
        return p_out.x, p_out.y, p_out.z, clamp(0.5 + u_s * 0.45, 0.01, 0.99), vf

    pouch = build_quad_grid_object(
        "Hoodie_KangarooPocket",
        nu,
        nv,
        eval_pouch,
        col,
        materials=mats["pocket"],
        flip_winding=False,
    )

    # Recessed dark interior backing inside hand openings
    def eval_inner(i, j, n_u, n_v):
        u_s = (i / n_u) * 2.0 - 1.0
        vf = lerp(0.06, 0.95, j / n_v)
        pt, nrm = sample_front_torso_at_x(u_s * half_w(vf) * 0.95, lerp(v_min, v_max, vf))
        p_out = pt + nrm * 0.0055
        return p_out.x, p_out.y, p_out.z, i / n_u, j / n_v

    inner = build_quad_grid_object(
        "Hoodie_KangarooPocketInterior",
        dcfg["pocket_in_nu"],
        dcfg["pocket_in_nv"],
        eval_inner,
        col,
        materials=mats["shadow_interior"],
        flip_winding=False,
    )
    return pouch, inner


def build_rib_collar(style: str, col, mats, dcfg: dict):
    """Builds a sculpted 3D ribbed crewneck or stand bomber collar."""
    is_bomber = style == "bomber"
    nu = dcfg["bomber_collar_nu"] if is_bomber else dcfg["rib_collar_nu"]
    nv = dcfg["bomber_collar_nv"] if is_bomber else dcfg["rib_collar_nv"]
    rib_count = dcfg["rib_collar_flutes"]

    def eval_fn(i, j, n_u, n_v):
        uf = i / n_u
        theta = (1.0 - uf) * math.tau
        vf = j / n_v
        sin_t = math.sin(theta)
        front_scoop = max(0.0, sin_t) ** 1.6
        back_lift = max(0.0, -sin_t) ** 1.3
        base_y = 1.668 - 0.066 * front_scoop

        if is_bomber:
            rise = 0.048 + 0.006 * back_lift - 0.016 * front_scoop
            outer_sc, inner_sc = 1.135, 0.905
            top_flare = 0.058 * (1.0 - 0.35 * front_scoop)
        else:
            rise = 0.034 + 0.005 * back_lift - 0.004 * front_scoop
            outer_sc, inner_sc = 1.055, 0.865
            top_flare = 0.014

        top_y = base_y + rise
        crest_v = 0.56
        if vf <= crest_v:
            p = vf / crest_v
            y = lerp(base_y - 0.014, top_y, math.sin(p * math.pi * 0.5))
            rad_sc = lerp(outer_sc, outer_sc - 0.045 + top_flare, p) + math.sin(p * math.pi) * 0.022
            flute_amp = 0.0026 * math.sin(p * math.pi * 0.92) if rib_count > 0 else 0.0
        else:
            p = (vf - crest_v) / (1.0 - crest_v)
            y = lerp(top_y, base_y - 0.026, 1.0 - math.cos(p * math.pi * 0.5))
            rad_sc = lerp(outer_sc - 0.045 + top_flare, inner_sc, smoothstep(0.0, 1.0, p))
            flute_amp = 0.0012 * (1.0 - p) if rib_count > 0 else 0.0

        sx, sz = superellipse(theta, 0.186 * rad_sc, 0.175 * rad_sc, 2.08)
        flute = math.cos(theta * rib_count) * flute_amp if rib_count > 0 else 0.0
        r = math.hypot(sx, sz) or 1.0
        return sx + (sx / r) * flute, y, sz + (sz / r) * flute, uf * 2.0, vf

    return build_quad_grid_object(
        "Hoodie_BomberCollar" if is_bomber else "Hoodie_CrewneckCollar",
        nu,
        nv,
        eval_fn,
        col,
        materials=mats["rib"],
        flip_winding=False,
        wrap_u=True,
        seam_cols=[0],
    )


def build_split_pockets(col, mats, dcfg: dict):
    """Builds two separate sculpted left & right jacket front pockets clear of center zipper."""
    v_min, v_max = 0.028, 0.325
    x_inner = 0.052
    created = []

    def outer_x(vf: float) -> float:
        return lerp(0.274, 0.188, smoothstep(0.20, 0.96, vf))

    for side in (-1, 1):
        sfx = "L" if side > 0 else "R"

        def eval_pouch(i, j, n_u, n_v, _side=side):
            uf = i / n_u
            vf = j / n_v
            u_in = uf if _side > 0 else (1.0 - uf)
            x_out = outer_x(vf)
            if u_in > 0.86:
                p = (u_in - 0.86) / 0.14
                u_pos = 1.0 - p * 0.05
                lip_ret = p
            else:
                u_pos = u_in / 0.86
                lip_ret = 0.0
            x_abs = lerp(x_inner, x_out, u_pos)
            pt, nrm = sample_front_torso_at_x(_side * x_abs, lerp(v_min, v_max, vf))

            opening = smoothstep(0.16, 0.34, vf) * (1.0 - smoothstep(0.90, 1.0, vf))
            v_env = math.sin(clamp(vf, 0.0, 1.0) * math.pi)
            in_fade = smoothstep(0.0, 0.18, u_pos)
            out_edge = smoothstep(0.65, 1.0, u_pos)
            off = (
                0.028 * (v_env ** 0.65) * in_fade * (0.72 + 0.28 * math.sin(u_pos * math.pi))
                + 0.018 * opening * out_edge
                - 0.0025 * (1.0 - in_fade * smoothstep(0.0, 0.08, vf) * (1.0 - smoothstep(0.92, 1.0, vf)))
            )
            if lip_ret > 0.0:
                off = max(0.002, off - lip_ret * (0.020 * opening + 0.012 * (1.0 - opening)))
            p_out = pt + nrm * off
            return p_out.x, p_out.y, p_out.z, uf, vf

        pouch = build_quad_grid_object(
            f"Hoodie_SplitPocket_{sfx}",
            dcfg["split_pocket_nu"],
            dcfg["split_pocket_nv"],
            eval_pouch,
            col,
            materials=mats["pocket"],
            flip_winding=False,
        )
        created.append(pouch)

        def eval_inner(i, j, n_u, n_v, _side=side):
            uf = i / n_u
            vf = lerp(0.08, 0.94, j / n_v)
            u_in = uf if _side > 0 else (1.0 - uf)
            x_abs = lerp(x_inner + 0.008, outer_x(vf) * 0.96, u_in)
            pt, nrm = sample_front_torso_at_x(_side * x_abs, lerp(v_min, v_max, vf))
            p_out = pt + nrm * 0.0045
            return p_out.x, p_out.y, p_out.z, uf, vf

        inner = build_quad_grid_object(
            f"Hoodie_SplitPocketInterior_{sfx}",
            dcfg["split_pocket_in_nu"],
            dcfg["split_pocket_in_nv"],
            eval_inner,
            col,
            materials=mats["shadow_interior"],
            flip_winding=False,
        )
        created.append(inner)

    return created


def sample_front_midline_py(vf: float, top_y: float):
    y_bot, y_join, y_torso_top = 0.864, 0.964, 1.604
    y = lerp(y_bot, top_y, clamp(vf, 0.0, 1.0))
    if y < y_join:
        p = clamp((y - y_bot) / (y_join - y_bot), 0.0, 1.0)
        z = lerp(0.249, 0.271, smoothstep(0.0, 1.0, p)) + math.sin(p * math.pi) * 0.003
        return Vector((0.0, y, z)), Vector((0.0, -0.18, 0.984)).normalized()
    if y <= y_torso_top:
        lo, hi = 0.0, 1.0
        for _ in range(12):
            mid = 0.5 * (lo + hi)
            _, py, _ = eval_torso_surface(math.pi * 0.5, mid)
            if py < y:
                lo = mid
            else:
                hi = mid
        vb = 0.5 * (lo + hi)
        return Vector(eval_torso_surface(math.pi * 0.5, vb)), torso_normal_three(math.pi * 0.5, vb)
    p = clamp((y - y_torso_top) / max(0.01, top_y - y_torso_top), 0.0, 1.0)
    _, _, top_z = eval_torso_surface(math.pi * 0.5, 1.0)
    return Vector((0.0, y, lerp(top_z + 0.006, top_z + 0.012, p))), Vector((0.0, 0.12, 0.993)).normalized()


def build_zipper_assembly(col, mats, is_bomber: bool, dcfg: dict):
    """Builds conformal center front fabric zipper placket, metallic teeth track & pull tab."""
    top_y = 1.638 if is_bomber else 1.602
    created = []

    def eval_tape(i, j, n_u, n_v):
        uf, vf = i / n_u, j / n_v
        u_s = uf * 2.0 - 1.0
        pt, nrm = sample_front_midline_py(vf, top_y)
        off = lerp(-0.0015, 0.0055, 1.0 - (abs(u_s) ** 3.0))
        p_out = pt + nrm * off
        return u_s * 0.0185, p_out.y, p_out.z, uf * 0.35, vf * 2.0

    created.append(
        build_quad_grid_object(
            "Hoodie_ZipperTape",
            dcfg["zip_tape_nu"],
            dcfg["zip_tape_nv"],
            eval_tape,
            col,
            materials=mats["rib"],
            flip_winding=False,
        )
    )

    def eval_track(i, j, n_u, n_v):
        uf, vf = i / n_u, j / n_v
        u_s = uf * 2.0 - 1.0
        pt, nrm = sample_front_midline_py(lerp(0.012, 0.992, vf), top_y)
        crown = math.cos(u_s * math.pi * 0.5)
        wave = (
            math.sin(vf * math.pi * 56.0 + (0.8 if u_s > 0.0 else -0.8)) * 0.0016 * crown
            if dcfg["zip_teeth_wave"]
            else 0.0
        )
        p_out = pt + nrm * (0.0052 + 0.0064 * crown + wave)
        return u_s * 0.0068, p_out.y, p_out.z, uf, vf

    created.append(
        build_quad_grid_object(
            "Hoodie_ZipperTrack",
            dcfg["zip_track_nu"],
            dcfg["zip_track_nv"],
            eval_track,
            col,
            materials=mats["metal"],
            flip_winding=False,
        )
    )

    # Metallic zipper slider carriage & pull tab
    slider_pt, slider_nrm = sample_front_midline_py(0.935 if is_bomber else 0.915, top_y)
    for b_name, dims, pos_three, rot_x in (
        (
            "Hoodie_ZipperSlider",
            (0.020, 0.014, 0.024),
            slider_pt + slider_nrm * 0.013,
            0.0,
        ),
        (
            "Hoodie_ZipperPullTab",
            (0.013, 0.0055, 0.044),
            Vector((0.0, slider_pt.y - 0.028, slider_pt.z + 0.008)) + slider_nrm * 0.018,
            -0.18,
        ),
    ):
        bm_b = bmesh.new()
        bmesh.ops.create_cube(bm_b, size=1.0)
        for v in bm_b.verts:
            v.co.x *= dims[0]
            v.co.y *= dims[1]
            v.co.z *= dims[2]
        b_mesh = bpy.data.meshes.new(b_name)
        bm_b.to_mesh(b_mesh)
        bm_b.free()
        b_mesh.materials.append(mats["metal"])
        b_obj = bpy.data.objects.new(b_name, b_mesh)
        col.objects.link(b_obj)
        b_obj.location = to_blender(pos_three.x, pos_three.y, pos_three.z)
        b_obj.rotation_euler = (rot_x, 0.0, 0.0)
        set_smooth_shading(b_obj)
        created.append(b_obj)

    return created


def compute_sleeve_frames(control_pts, steps: int):
    frames = []
    b_vec = Vector((0.0, 0.0, 1.0))
    for k in range(steps + 1):
        t = k / steps
        pt = catmull_rom_vec3(control_pts, t)
        p0 = catmull_rom_vec3(control_pts, max(0.0, t - 0.005))
        p1 = catmull_rom_vec3(control_pts, min(1.0, t + 0.005))
        t_vec = (p1 - p0).normalized()
        b_vec = (b_vec - t_vec * b_vec.dot(t_vec)).normalized()
        n_vec = b_vec.cross(t_vec).normalized()
        frames.append((pt, t_vec, n_vec, b_vec.copy()))
    return frames


def build_sleeve_and_cuff(side: int, col, mats, dcfg: dict):
    suffix = "L" if side > 0 else "R"
    sleeve_mat = mats["sleeve_left"] if side > 0 else mats["sleeve_right"]
    control_pts = [
        Vector((side * 0.305, 1.452, -0.008)),
        Vector((side * 0.415, 1.444, -0.008)),
        Vector((side * 0.498, 1.392, -0.011)),
        Vector((side * 0.556, 1.278, -0.016)),
        Vector((side * 0.588, 1.148, -0.020)),
        Vector((side * 0.614, 1.002, 0.004)),
        Vector((side * 0.628, 0.914, 0.022)),
    ]

    nu = dcfg["sleeve_nu"]
    nv = dcfg["sleeve_nv"]
    frames = compute_sleeve_frames(control_pts, nv)
    phi_offset = math.pi if side > 0 else 0.0

    def eval_sleeve(i, j, n_u, n_v):
        uf = i / n_u
        t = j / n_v
        phi = uf * math.tau + phi_offset
        pt, _t_v, n_v_vec, b_v = frames[j]

        if t < 0.06:
            p = t / 0.06
            cap_scale = max(0.015, math.sin(p * math.pi * 0.5))
            r_lat = 0.114 * cap_scale
            r_fb = 0.128 * cap_scale
        elif t < 0.28:
            p = smoothstep(0.0, 1.0, (t - 0.06) / 0.22)
            r_lat = lerp(0.114, 0.144, p)
            r_fb = lerp(0.128, 0.155, p)
        elif t < 0.78:
            p = (t - 0.28) / 0.50
            r_lat = lerp(0.144, 0.136, p) + math.sin(p * math.pi) * 0.004
            r_fb = lerp(0.155, 0.138, p)
        else:
            p = (t - 0.78) / 0.22
            puff = math.sin(min(1.0, p * 1.4) * math.pi) * 0.012
            ease = smoothstep(0.15, 1.0, p)
            r_lat = lerp(0.136, 0.092, ease) + puff
            r_fb = lerp(0.138, 0.092, ease) + puff

        dn, db = superellipse(phi, r_lat, r_fb, 2.22)
        elbow_env = math.exp(-(((t - 0.52) / 0.11) ** 2))
        elbow_fold = math.sin((t - 0.52) * 42.0) * 0.0042 * elbow_env * (0.35 + 0.65 * max(0.0, math.sin(phi)))
        gather_pleats = math.sin(phi * 9.0 + side * 0.6) * 0.0038 * smoothstep(0.76, 0.98, t)
        rad_add = elbow_fold + gather_pleats
        r_len = math.hypot(dn, db) or 1.0
        dn += (dn / r_len) * rad_add
        db += (db / r_len) * rad_add

        pos = pt + n_v_vec * dn + b_v * db
        return pos.x, pos.y, pos.z, 1.0 - uf, 1.0 - t

    sleeve_obj = build_quad_grid_object(
        f"Hoodie_Sleeve_{suffix}",
        nu,
        nv,
        eval_sleeve,
        col,
        materials=sleeve_mat,
        flip_winding=False,
        wrap_u=True,
        seam_cols=[0],
    )

    # Ribbed wrist cuff continuing along exact forearm exit tangent
    end_pt, end_t, end_n, end_b = frames[-1]
    cuff_len = 0.098
    cuff_nu = dcfg["cuff_nu"]
    cuff_nv = dcfg["cuff_nv"]
    cuff_flutes = dcfg["cuff_flutes"]

    def eval_cuff(i, j, n_u, n_v):
        uf = i / n_u
        vf = j / n_v
        phi = uf * math.tau + phi_offset
        if vf <= 0.78:
            p = vf / 0.78
            dist = lerp(-0.010, cuff_len, p)
            rad = lerp(0.095, 0.080, smoothstep(0.0, 1.0, p)) + math.sin(p * math.pi) * 0.0025
            flute_amp = 0.0032 * math.sin(clamp(p * 1.05, 0.0, 1.0) * math.pi * 0.94)
        else:
            p = (vf - 0.78) / 0.22
            ang = p * math.pi * 0.5
            dist = cuff_len + 0.006 * math.sin(ang) - 0.032 * (1.0 - math.cos(ang))
            rad = lerp(0.080, 0.068, p)
            flute_amp = 0.001 * (1.0 - p)

        dn, db = superellipse(phi, rad, rad * 1.03, 2.2)
        flute = math.cos(phi * cuff_flutes) * flute_amp if cuff_flutes > 0 else 0.0
        r_len = math.hypot(dn, db) or 1.0
        dn += (dn / r_len) * flute
        db += (db / r_len) * flute
        pos = end_pt + end_t * dist + end_n * dn + end_b * db
        return pos.x, pos.y, pos.z, uf, 1.0 - vf

    cuff_obj = build_quad_grid_object(
        f"Hoodie_Cuff_{suffix}",
        cuff_nu,
        cuff_nv,
        eval_cuff,
        col,
        materials=mats["rib"],
        flip_winding=False,
        wrap_u=True,
        seam_cols=[0],
    )

    cuff_exit = end_pt + end_t * cuff_len
    return sleeve_obj, cuff_obj, (cuff_exit, end_t, end_n, end_b, side)


def build_hood_down(col, mats, dcfg: dict):
    """Builds the resting folded Hood Down (collar neckband + multi-fold back drape)."""
    c_nu = dcfg["hd_collar_nu"]
    c_nv = dcfg["hd_collar_nv"]
    split_c = max(1, min(c_nv - 1, int(round(c_nv * 0.56))))

    def eval_collar(i, j, n_u, n_v):
        uf = i / n_u
        theta = (1.0 - uf) * math.tau
        vf = j / n_v
        sin_t = math.sin(theta)
        front_scoop = max(0.0, sin_t) ** 1.6
        back_lift = max(0.0, -sin_t) ** 1.4

        base_y = 1.662 - 0.062 * front_scoop
        top_y = 1.702 - 0.044 * front_scoop + 0.016 * back_lift
        roll_ang = vf * math.pi
        rad_sc = lerp(1.06, 0.84, smoothstep(0.35, 1.0, vf)) + math.sin(roll_ang) * 0.055
        y = (
            lerp(base_y - 0.012, top_y, math.sin((vf / 0.55) * math.pi * 0.5))
            if vf <= 0.55
            else lerp(top_y, base_y - 0.025, smoothstep(0.55, 1.0, vf))
        )
        sx, sz = superellipse(theta, 0.198 * rad_sc, 0.190 * rad_sc, 2.12)
        return sx, y, sz + front_scoop * math.sin(roll_ang) * 0.016, uf * 2.0, vf

    collar = build_quad_grid_object(
        "Hoodie_HoodDown_Collar",
        c_nu,
        c_nv,
        eval_collar,
        col,
        materials=[mats["body"], mats["lining"]],
        flip_winding=False,
        wrap_u=True,
        mat_index_fn=lambda _i, j, _nu, _nv: 0 if j < split_c else 1,
    )

    profile_keys = [
        (0.015, -0.030),
        (0.068, -0.122),
        (0.142, -0.168),
        (0.194, -0.138),
        (0.178, -0.078),
        (0.182, -0.014),
        (0.136,  0.056),
        (0.104,  0.068),
        (0.080,  0.044),
        (0.092, -0.032),
        (0.054, -0.064),
        (0.015, -0.028),
    ]

    d_nu = dcfg["hd_drape_nu"]
    d_nv = dcfg["hd_drape_nv"]
    split_d = max(1, min(d_nv - 1, int(round(d_nv * 0.72))))

    def eval_drape(i, j, n_u, n_v):
        uf = i / n_u
        vf = j / n_v
        s = uf * 2.0 - 1.0
        arch_env = max(0.0, math.cos(s * math.pi * 0.5)) ** 0.72
        side_ang = s * math.pi * 0.60

        ax = math.sin(side_ang) * 0.214
        az = -math.cos(side_ang) * 0.194 - 0.018
        ay = 1.662 - 0.044 * (1.0 - arch_env)

        dx = math.sin(side_ang) * 0.56
        dz = -math.cos(side_ang) * 0.94 - 0.16 * arch_env
        dlen = math.hypot(dx, dz) or 1.0
        nx, nz = dx / dlen, dz / dlen

        p_dr, p_dy = catmull_rom_2d(profile_keys, vf)
        dr = p_dr * (0.24 + 0.76 * arch_env)
        dy = p_dy * (0.20 + 0.80 * arch_env)
        corner_flare = math.sin(s * math.pi) * math.sin(clamp(vf / 0.72, 0.0, 1.0) * math.pi) * 0.036

        x = ax + nx * dr + corner_flare
        y = ay + dy
        z = az + nz * dr

        tip = smoothstep(0.84, 1.0, abs(s))
        x = lerp(x, (-1.0 if s < 0.0 else 1.0) * 0.194, tip * 0.68)
        y = lerp(y, 1.638, tip * 0.72)
        z = lerp(z, 0.068, tip * 0.68)
        return x, y, z, uf * 1.4, vf * 1.2

    drape = build_quad_grid_object(
        "Hoodie_HoodDown_Drape",
        d_nu,
        d_nv,
        eval_drape,
        col,
        materials=[mats["body"], mats["lining"]],
        flip_winding=True,
        wrap_u=False,
        mat_index_fn=lambda _i, j, _nu, _nv: 0 if j < split_d else 1,
    )
    return collar, drape


def build_hood_up(col, mats, dcfg: dict, deep_cloak: bool = False):
    """Builds the sculpted double-walled Hood Up with rolled face rim & inner lining."""
    def eval_hood_surface(alpha: float, t: float, inset: float = 0.0):
        sa, ca = math.sin(alpha), math.cos(alpha)
        sx = sgn_pow(sa, 2.0 / 2.38)
        cy = sgn_pow(ca, 2.0 / 2.38)

        extra_d = 0.036 if deep_cloak else 0.0
        extra_c = 0.018 if deep_cloak else 0.0
        x_rim = (0.298 + (0.010 if deep_cloak else 0.0) - inset) * sx
        y_rim = 1.948 + (0.318 + extra_c - inset) * cy
        z_rim = (
            0.140 + (0.018 if deep_cloak else 0.0)
            + (max(0.0, ca) ** 1.5) * (0.068 + extra_d)
            + (max(0.0, -ca) ** 1.8) * 0.078
            - inset * 0.32
        )

        y_spine = 1.952 + (0.304 + extra_c - inset * 0.85) * ca
        z_spine = -0.230 - (0.126 + (0.018 if deep_cloak else 0.0) - inset * 0.9) * (1.0 - ca * ca) + inset * 0.42

        w_curve = (math.cos(t * math.pi * 0.5) ** 0.54) * (1.0 + 0.165 * math.sin(t * math.pi))
        x = x_rim * w_curve
        crown_lift = math.sin(t * math.pi) * (0.052 + extra_c * 0.5) * max(0.0, ca) * (1.0 - inset * 5.0)
        neck_drape = math.sin(t * math.pi) * 0.012 * (max(0.0, -ca) ** 1.6)
        y = lerp(y_rim, y_spine, smoothstep(0.0, 1.0, t)) + crown_lift - neck_drape

        z_arch = math.sin(t * math.pi * 0.5) ** 0.92
        z = lerp(z_rim, z_spine, z_arch)
        peak = (max(0.0, ca) ** 3.0) * smoothstep(0.55, 1.0, t)
        z -= peak * (0.032 if deep_cloak else 0.018) * (1.0 - inset * 10.0)
        return x, y, z

    nu = dcfg["hu_nu"]
    n_outer = dcfg["hu_outer"]
    n_rim = dcfg["hu_rim"]
    n_inner = dcfg["hu_inner"]
    nv = n_outer + n_rim + n_inner
    wall = 0.032
    split_row = n_outer + int(n_rim * 0.55)

    def eval_full(i, j, n_u, _n_v):
        uf = i / n_u
        alpha = uf * math.tau
        if j <= n_outer:
            t = 1.0 - (j / n_outer)
            x, y, z = eval_hood_surface(alpha, t, 0.0)
            return x, y, z, uf * 1.6, t
        if j < n_outer + n_rim:
            p = (j - n_outer) / n_rim
            ang = p * math.pi
            ox, oy, oz = eval_hood_surface(alpha, 0.0, 0.0)
            ix, iy, iz = eval_hood_surface(alpha, 0.0, wall)
            return (
                0.5 * (ox + ix) + 0.5 * (ox - ix) * math.cos(ang),
                0.5 * (oy + iy) + 0.5 * (oy - iy) * math.cos(ang),
                0.5 * (oz + iz) + math.sin(ang) * 0.019,
                uf * 1.6,
                p * 0.15,
            )
        t = (j - (n_outer + n_rim)) / n_inner
        x, y, z = eval_hood_surface(alpha, t, wall)
        return x, y, z, uf * 1.6, t

    shell = build_quad_grid_object(
        "Hoodie_HoodUp_Shell",
        nu,
        nv,
        eval_full,
        col,
        materials=[mats["body"], mats["lining"]],
        flip_winding=True,
        wrap_u=True,
        mat_index_fn=lambda _i, j, _nu, _nv: 0 if j < split_row else 1,
        seam_cols=[0],
    )

    # Collar base skirt seamlessly merging hood-up onto torso shoulders
    def eval_skirt(i, j, n_u, n_v):
        uf = i / n_u
        theta = (1.0 - uf) * math.tau
        vf = j / n_v
        front_scoop = max(0.0, math.sin(theta)) ** 1.6
        a = lerp(0.242, 0.214, smoothstep(0.0, 1.0, vf))
        b = lerp(0.228, 0.205, smoothstep(0.0, 1.0, vf))
        y_base = 1.648 - 0.056 * front_scoop
        y = lerp(y_base - 0.018, y_base + 0.058, vf)
        sx, sz = superellipse(theta, a, b, 2.2)
        return sx, y, sz + front_scoop * math.sin(vf * math.pi) * 0.018, uf * 2.0, vf

    collar_base = build_quad_grid_object(
        "Hoodie_HoodUp_CollarBase",
        dcfg["hu_skirt_nu"],
        dcfg["hu_skirt_nv"],
        eval_skirt,
        col,
        materials=mats["body"],
        flip_winding=False,
        wrap_u=True,
    )
    return shell, collar_base


def build_drawstrings_and_hardware(col, mats, dcfg: dict):
    """Builds curved hanging drawstrings (mesh tubes), metallic grommets & aglet tips."""
    created = []
    for side in (-1, 1):
        suffix = "L" if side > 0 else "R"
        x_base, y_base, z_base = side * 0.068, 1.612, 0.222

        # 1. Metallic Grommet Eyelet (torus mesh)
        bm = bmesh.new()
        seg_maj, seg_min = dcfg["grom_maj"], dcfg["grom_min"]
        r_maj, r_min = 0.0135, 0.0042
        rings = []
        for a_i in range(seg_maj):
            ang = (a_i / seg_maj) * math.tau
            ca, sa = math.cos(ang), math.sin(ang)
            ring = []
            for b_i in range(seg_min):
                bang = (b_i / seg_min) * math.tau
                rr = r_maj + r_min * math.cos(bang)
                ring.append(bm.verts.new((rr * ca, rr * sa, r_min * math.sin(bang))))
            rings.append(ring)
        for a_i in range(seg_maj):
            an = (a_i + 1) % seg_maj
            for b_i in range(seg_min):
                bn = (b_i + 1) % seg_min
                f = bm.faces.new((rings[a_i][b_i], rings[an][b_i], rings[an][bn], rings[a_i][bn]))
                f.smooth = True
        grom_mesh = bpy.data.meshes.new(f"Hoodie_Grommet_{suffix}")
        bm.to_mesh(grom_mesh)
        bm.free()
        grom_mesh.materials.append(mats["metal"])
        grom_obj = bpy.data.objects.new(f"Hoodie_Grommet_{suffix}", grom_mesh)
        col.objects.link(grom_obj)
        grom_obj.location = to_blender(x_base, y_base, z_base)
        grom_obj.rotation_euler = (math.radians(78.0), 0.0, side * math.radians(-14.0))
        created.append(grom_obj)

        # 2. Hanging Drawstring Cord (all-quad swept mesh tube so it skins cleanly to UpperTorso!)
        end_v = 0.470 if side < 0 else 0.508

        def sample_cord(x_off, v_torso, clearance):
            pt, nrm = sample_front_torso_at_x(x_base + side * x_off, v_torso)
            return pt + nrm * clearance

        pts_three = [
            Vector((x_base, y_base, z_base - 0.004)),
            Vector((x_base + side * 0.007, y_base - 0.026, z_base + 0.036)),
            sample_cord(0.014, 0.74, 0.022),
            sample_cord(0.011, 0.62, 0.019),
            sample_cord(0.019, lerp(end_v, 0.62, 0.35), 0.018),
            sample_cord(0.013, end_v, 0.018),
        ]

        cord_steps = dcfg["cord_steps"]
        cord_frames = compute_sleeve_frames(pts_three, cord_steps)
        cord_rad = 0.0076

        def eval_cord(i, j, n_u, n_v):
            uf = i / n_u
            phi = uf * math.tau
            pt, _tv, nv_v, bv_v = cord_frames[j]
            pos = pt + nv_v * (math.cos(phi) * cord_rad) + bv_v * (math.sin(phi) * cord_rad)
            return pos.x, pos.y, pos.z, uf, j / n_v

        cord_obj = build_quad_grid_object(
            f"Hoodie_Drawstring_{suffix}",
            dcfg["cord_nu"],
            cord_steps,
            eval_cord,
            col,
            materials=mats["drawstring"],
            flip_winding=False,
            wrap_u=True,
        )
        created.append(cord_obj)

        # 3. Metallic Cylindrical Aglet Tip aligned to the cord end tangent
        end_pt = to_blender(*pts_three[-1])
        prev_pt = to_blender(*pts_three[-2])
        end_dir = (end_pt - prev_pt).normalized()

        aglet_len = 0.036
        bm_a = bmesh.new()
        bmesh.ops.create_cone(
            bm_a,
            cap_ends=True,
            cap_tris=False,
            segments=dcfg["aglet_segs"],
            radius1=0.0082,
            radius2=0.0088,
            depth=aglet_len,
        )
        for f in bm_a.faces:
            f.smooth = True
        aglet_mesh = bpy.data.meshes.new(f"Hoodie_Aglet_{suffix}")
        bm_a.to_mesh(aglet_mesh)
        bm_a.free()
        aglet_mesh.materials.append(mats["metal"])

        aglet_obj = bpy.data.objects.new(f"Hoodie_Aglet_{suffix}", aglet_mesh)
        col.objects.link(aglet_obj)
        aglet_obj.location = end_pt + end_dir * (aglet_len * 0.42)
        aglet_obj.rotation_mode = "QUATERNION"
        aglet_obj.rotation_quaternion = Vector((0.0, 0.0, -1.0)).rotation_difference(end_dir)

        if dcfg["aglet_bevel"]:
            bev = aglet_obj.modifiers.new("Bevel", "BEVEL")
            bev.width = 0.0018
            bev.segments = 2
        created.append(aglet_obj)

    return created


def eval_cloak_body_surface(theta: float, v: float):
    """Evaluates the full-length A-line flared anime cloak body (y = 0.240..1.672)."""
    vc = clamp(v, 0.0, 1.0)
    sin_t, cos_t = math.sin(theta), math.cos(theta)

    if vc >= 0.44:
        vu = (vc - 0.44) / 0.56
        if vu <= 0.76:
            p = vu / 0.76
            a = lerp(0.445, 0.482, smoothstep(0.0, 1.0, p))
            b = lerp(0.278, 0.282, smoothstep(0.0, 1.0, p))
            n = 2.66
            y = 0.955 + p * 0.585
        else:
            p = (vu - 0.76) / 0.24
            ang = p * math.pi * 0.5
            a = lerp(0.184, 0.482, math.cos(ang) ** 0.72)
            b = lerp(0.172, 0.282, math.cos(ang) ** 0.82)
            n = lerp(2.66, 2.05, smoothstep(0.15, 0.95, p))
            front_f = max(0.0, sin_t) ** 1.65
            side_d = (abs(cos_t) ** 2.0) * math.sin(p * math.pi) * 0.022
            y = 1.540 + ((1.672 - 0.068 * front_f) - 1.540) * math.sin(ang) - side_d

        x, z = superellipse(theta, a, b, n)
        z += 0.014 * (max(0.0, sin_t) ** 2.0) * math.exp(-(((vu - 0.56) / 0.23) ** 2))
        z -= 0.010 * (max(0.0, -sin_t) ** 2.0) * math.exp(-(((vu - 0.60) / 0.23) ** 2))
        sh_f = math.exp(-(((vu - 0.74) / 0.10) ** 2)) * (abs(cos_t) ** 3.0)
        x += (-1.0 if x < 0.0 else 1.0) * sh_f * 0.008
        return x, y, z

    skirt_t = vc / 0.44
    flare = (1.0 - skirt_t) ** 1.28
    a = 0.445 + 0.105 * flare
    b = 0.278 + 0.092 * flare
    n = lerp(2.38, 2.66, skirt_t)
    y = lerp(0.240, 0.955, skirt_t)
    x, z = superellipse(theta, a, b, n)

    front_flat = 1.0 - 0.85 * (max(0.0, sin_t) ** 6.0)
    pleat = (math.cos(theta * 6.0) * 0.0115 + math.sin(theta * 4.0 + 0.4) * 0.0045) * ((1.0 - skirt_t) ** 1.35) * front_flat
    r_len = math.hypot(x, z) or 1.0
    return x + (x / r_len) * pleat, y, z + (z / r_len) * pleat


def build_cloak_body(col, mats, dcfg: dict):
    """Builds the full-length watertight A-line cloak shell + contrasting bottom inner skirt hem lining."""
    nu = dcfg["cloak_nu"]
    if nu % 2 != 0:
        nu += 1
    nv = dcfg["cloak_nv"]
    half_nu = nu // 2
    a_ref = 0.515
    y_min, y_max = 0.240, 1.668

    mesh = bpy.data.meshes.new("Hoodie_Torso")
    body = bpy.data.objects.new("Hoodie_Torso", mesh)
    col.objects.link(body)
    mesh.materials.append(mats["front"])
    mesh.materials.append(mats["back"])

    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    verts = [[None] * nu for _ in range(nv + 1)]
    coords = [[(0.0, 0.0, 0.0)] * (nu + 1) for _ in range(nv + 1)]

    for j in range(nv + 1):
        vp = j / nv
        for i in range(nu + 1):
            if i <= half_nu:
                theta = math.pi * (1.0 - i / half_nu)
            else:
                theta = math.pi * (2.0 - (i - half_nu) / half_nu)
            x, y, z = eval_cloak_body_surface(theta, vp)
            coords[j][i] = (x, y, z)
            if i < nu:
                verts[j][i] = bm.verts.new(to_blender(x, y, z))

    def panel_uv(is_front: bool, l_col: int, j_row: int):
        t = l_col / half_nu
        x, y, _z = coords[j_row][l_col if is_front else (half_nu + l_col)]
        u = clamp(0.5 + (0.38 if is_front else -0.38) * (x / a_ref) + 0.12 * (2.0 * t - 1.0), 0.001, 0.999)
        return (u, clamp((y - y_min) / (y_max - y_min), 0.001, 0.999))

    for j in range(nv):
        for i in range(nu):
            is_front = i < half_nu
            li = i if is_front else (i - half_nu)
            inext = (i + 1) % nu
            face = bm.faces.new((verts[j][i], verts[j][inext], verts[j + 1][inext], verts[j + 1][i]))
            face.smooth = True
            face.material_index = 0 if is_front else 1
            for loop, uvv in zip(
                face.loops,
                (
                    panel_uv(is_front, li, j),
                    panel_uv(is_front, li + 1, j),
                    panel_uv(is_front, li + 1, j + 1),
                    panel_uv(is_front, li, j + 1),
                ),
            ):
                loop[uv_layer].uv = uvv

    bm.edges.ensure_lookup_table()
    for j in range(nv):
        for sc in (0, half_nu):
            e = bm.edges.get((verts[j][sc], verts[j + 1][sc]))
            if e is not None:
                e.seam = True
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    set_smooth_shading(body)

    # Folded contrasting inner skirt hem lining
    def eval_hem(i, j, n_u, n_v):
        uf, vf = i / n_u, j / n_v
        theta = (1.0 - uf) * math.tau
        px, py, pz = eval_cloak_body_surface(theta, lerp(0.0, 0.11, vf))
        inset = lerp(0.004, 0.024, math.sin(vf * math.pi * 0.5))
        r = math.hypot(px, pz) or 1.0
        return px - (px / r) * inset, py + (-0.004 if j == 0 else 0.0), pz - (pz / r) * inset, uf * 2.0, vf

    hem_lin = build_quad_grid_object(
        "Hoodie_CloakHemLining",
        dcfg["cloak_hem_nu"],
        dcfg["cloak_hem_nv"],
        eval_hem,
        col,
        materials=mats["lining"],
        flip_winding=True,
        wrap_u=True,
    )

    # Inner neck throat liner
    def eval_liner(i, j, n_u, n_v):
        t, vf = i / n_u, j / n_v
        tx, ty, tz = eval_cloak_body_surface((1.0 - t) * math.tau, 1.0)
        sc = lerp(0.86, 0.985, vf)
        return tx * sc, ty - (1.0 - vf) * 0.085, tz * sc, t * 2.0, vf

    neck_lin = build_quad_grid_object(
        "Hoodie_NeckLiner",
        dcfg["neck_nu"],
        dcfg["neck_nv"],
        eval_liner,
        col,
        materials=mats["lining"],
        flip_winding=True,
        wrap_u=True,
    )
    return body, neck_lin, hem_lin


def build_cloak_sleeve(side: int, col, mats, dcfg: dict):
    """Builds wide open flared anime cloak sleeves with contrasting inner cuff lining."""
    sfx = "L" if side > 0 else "R"
    s_mat = mats["sleeve_left"] if side > 0 else mats["sleeve_right"]
    pts = [
        Vector((side * 0.305, 1.452, -0.008)),
        Vector((side * 0.415, 1.444, -0.008)),
        Vector((side * 0.500, 1.390, -0.011)),
        Vector((side * 0.562, 1.272, -0.016)),
        Vector((side * 0.598, 1.138, -0.018)),
        Vector((side * 0.628, 0.968,  0.014)),
        Vector((side * 0.644, 0.828,  0.036)),
    ]
    nu, nv = dcfg["cloak_sleeve_nu"], dcfg["cloak_sleeve_nv"]
    frames = compute_sleeve_frames(pts, nv)
    phi_off = math.pi if side > 0 else 0.0

    def eval_sl(i, j, n_u, n_v):
        uf, t = i / n_u, j / n_v
        phi = uf * math.tau + phi_off
        pt, _tv, nv_v, bv_v = frames[j]
        if t < 0.06:
            sc = max(0.015, math.sin((t / 0.06) * math.pi * 0.5))
            r_lat, r_fb = 0.114 * sc, 0.128 * sc
        elif t < 0.30:
            p = smoothstep(0.0, 1.0, (t - 0.06) / 0.24)
            r_lat, r_fb = lerp(0.114, 0.148, p), lerp(0.128, 0.158, p)
        elif t < 0.68:
            p = (t - 0.30) / 0.38
            r_lat, r_fb = lerp(0.148, 0.152, p), 0.158
        else:
            p = smoothstep(0.0, 1.0, (t - 0.68) / 0.32)
            r_lat, r_fb = lerp(0.152, 0.172, p), lerp(0.158, 0.176, p)
        dn, db = superellipse(phi, r_lat, r_fb, 2.25)
        pos = pt + nv_v * dn + bv_v * db
        return pos.x, pos.y, pos.z, 1.0 - uf, 1.0 - t

    sl_obj = build_quad_grid_object(
        f"Hoodie_Sleeve_{sfx}",
        nu,
        nv,
        eval_sl,
        col,
        materials=s_mat,
        flip_winding=False,
        wrap_u=True,
        seam_cols=[0],
    )

    end_pt, end_t, end_n, end_b = frames[-1]

    def eval_lin(i, j, n_u, n_v):
        uf, vf = i / n_u, j / n_v
        phi = uf * math.tau + phi_off
        if vf <= 0.35:
            ang = (vf / 0.35) * math.pi * 0.5
            dist = 0.008 * math.sin(ang)
            rl, rf = lerp(0.172, 0.156, 1.0 - math.cos(ang)), lerp(0.176, 0.160, 1.0 - math.cos(ang))
        else:
            p = (vf - 0.35) / 0.65
            dist = lerp(0.008, -0.145, p)
            rl, rf = lerp(0.156, 0.132, p), lerp(0.160, 0.136, p)
        dn, db = superellipse(phi, rl, rf, 2.25)
        pos = end_pt + end_t * dist + end_n * dn + end_b * db
        return pos.x, pos.y, pos.z, uf, vf

    lin_obj = build_quad_grid_object(
        f"Hoodie_SleeveLining_{sfx}",
        nu,
        dcfg["cloak_cuff_lin_nv"],
        eval_lin,
        col,
        materials=mats["lining"],
        flip_winding=False,
        wrap_u=True,
    )
    return sl_obj, lin_obj, (end_pt, end_t, end_n, end_b, side)


def build_cloak_zipper(col, mats, is_high_collar: bool, dcfg: dict):
    """Builds full-length contrasting center front trim placket (lining) + metallic zipper."""
    top_y = 1.652 if is_high_collar else 1.606
    y_bot, y_torso_top = 0.252, 1.604
    created = []

    def sample_mid(vf: float):
        y = lerp(y_bot, top_y, clamp(vf, 0.0, 1.0))
        if y <= y_torso_top:
            lo, hi = 0.0, 1.0
            for _ in range(14):
                mid = 0.5 * (lo + hi)
                _, py, _ = eval_cloak_body_surface(math.pi * 0.5, mid)
                if py < y:
                    lo = mid
                else:
                    hi = mid
            vb = 0.5 * (lo + hi)
            p0 = Vector(eval_cloak_body_surface(math.pi * 0.5, max(0.005, vb - 0.002)))
            p1 = Vector(eval_cloak_body_surface(math.pi * 0.5, min(0.995, vb + 0.002)))
            pt_l = Vector(eval_cloak_body_surface(math.pi * 0.5 - 0.0025, vb))
            pt_r = Vector(eval_cloak_body_surface(math.pi * 0.5 + 0.0025, vb))
            n = (pt_l - pt_r).cross(p1 - p0).normalized()
            return Vector(eval_cloak_body_surface(math.pi * 0.5, vb)), n
        p = clamp((y - y_torso_top) / max(0.01, top_y - y_torso_top), 0.0, 1.0)
        _, _, tz = eval_cloak_body_surface(math.pi * 0.5, 1.0)
        return Vector((0.0, y, lerp(tz + 0.008, tz + 0.022, p))), Vector((0.0, 0.14, 0.99)).normalized()

    def eval_tape(i, j, n_u, n_v):
        uf, vf = i / n_u, j / n_v
        u_s = uf * 2.0 - 1.0
        pt, nrm = sample_mid(vf)
        p_out = pt + nrm * lerp(-0.0015, 0.0062, 1.0 - (abs(u_s) ** 3.0))
        return u_s * 0.022, p_out.y, p_out.z, uf * 0.35, vf * 3.0

    created.append(build_quad_grid_object("Hoodie_ZipperTape", dcfg["zip_tape_nu"], dcfg["cloak_zip_tape_nv"], eval_tape, col, materials=mats["lining"]))

    def eval_track(i, j, n_u, n_v):
        uf, vf = i / n_u, j / n_v
        u_s = uf * 2.0 - 1.0
        pt, nrm = sample_mid(lerp(0.008, 0.992, vf))
        crown = math.cos(u_s * math.pi * 0.5)
        wave = math.sin(vf * math.pi * 92.0 + (0.8 if u_s > 0.0 else -0.8)) * 0.0016 * crown if dcfg["zip_teeth_wave"] else 0.0
        p_out = pt + nrm * (0.0058 + 0.0062 * crown + wave)
        return u_s * 0.0066, p_out.y, p_out.z, uf, vf

    created.append(build_quad_grid_object("Hoodie_ZipperTrack", dcfg["zip_track_nu"], dcfg["cloak_zip_track_nv"], eval_track, col, materials=mats["metal"]))

    s_pt, s_nrm = sample_mid(0.955 if is_high_collar else 0.942)
    for b_name, dims, pos_three, rot_x in (
        ("Hoodie_ZipperSlider", (0.020, 0.014, 0.024), s_pt + s_nrm * 0.013, 0.0),
        ("Hoodie_ZipperPullTab", (0.013, 0.0055, 0.044), Vector((0.0, s_pt.y - 0.028, s_pt.z + 0.008)) + s_nrm * 0.018, -0.18),
    ):
        bm_b = bmesh.new()
        bmesh.ops.create_cube(bm_b, size=1.0)
        for v in bm_b.verts:
            v.co.x *= dims[0]
            v.co.y *= dims[1]
            v.co.z *= dims[2]
        bm_mesh = bpy.data.meshes.new(b_name)
        bm_b.to_mesh(bm_mesh)
        bm_b.free()
        bm_mesh.materials.append(mats["metal"])
        b_obj = bpy.data.objects.new(b_name, bm_mesh)
        col.objects.link(b_obj)
        b_obj.location = to_blender(pos_three.x, pos_three.y, pos_three.z)
        b_obj.rotation_euler = (rot_x, 0.0, 0.0)
        set_smooth_shading(b_obj)
        created.append(b_obj)

    return created


def build_high_stand_collar(col, mats, dcfg: dict):
    """Builds a dramatic tall sculpted anime High Stand Collar (y = 1.61..1.845) with V-notch & inner lining."""
    nu, nv = dcfg["high_collar_nu"], dcfg["high_collar_nv"]
    split_row = max(1, min(nv - 1, int(round(nv * 0.52))))

    def eval_hc(i, j, n_u, n_v):
        uf, vf = i / n_u, j / n_v
        theta = (1.0 - uf) * math.tau
        sin_t = math.sin(theta)
        front_f = max(0.0, sin_t) ** 1.6
        v_notch = max(0.0, sin_t) ** 5.0
        base_y = 1.666 - 0.064 * front_f
        top_y = 1.845 - 0.032 * front_f - 0.148 * v_notch

        if vf <= 0.48:
            p = vf / 0.48
            y = lerp(base_y - 0.016, top_y, p)
            a, b = lerp(0.214, 0.286, smoothstep(0.0, 1.0, p)), lerp(0.204, 0.274, smoothstep(0.0, 1.0, p))
        elif vf <= 0.62:
            p = (vf - 0.48) / 0.14
            y = top_y + math.sin(p * math.pi) * 0.011
            a, b = lerp(0.286, 0.264, p), lerp(0.274, 0.252, p)
        else:
            p = (vf - 0.62) / 0.38
            y = lerp(top_y, base_y - 0.024, p)
            a, b = lerp(0.264, 0.194, smoothstep(0.0, 1.0, p)), lerp(0.252, 0.184, smoothstep(0.0, 1.0, p))

        sx, sz = superellipse(theta, a, b, 2.15)
        return sx, y, sz, uf * 2.0, vf

    return build_quad_grid_object(
        "Hoodie_HighCollar",
        nu,
        nv,
        eval_hc,
        col,
        materials=[mats["body"], mats["lining"]],
        flip_winding=False,
        wrap_u=True,
        mat_index_fn=lambda _i, j, _nu, _nv: 0 if j < split_row else 1,
    )


# =============================================================================
# STYLIZED ROBLOX R15 REFERENCE MANNEQUIN (PROPORTION CHECK)
# =============================================================================

def build_rounded_limb(name, w_top, d_top, w_bot, d_bot, height, loc_three, col, mat, bevel=0.030, super_n=4.2):
    half_h = height * 0.5
    bev = min(bevel, height * 0.35)
    lx, ly, lz = loc_three

    def eval_fn(i, j, n_u, n_v):
        uf = i / n_u
        theta = (1.0 - uf) * math.tau
        vf = j / n_v
        if vf < 0.20:
            ang = (vf / 0.20) * math.pi * 0.5
            sc = max(0.002, math.sin(ang))
            y = -half_h + bev * (1.0 - math.cos(ang))
            tv = 0.0
        elif vf <= 0.80:
            p = (vf - 0.20) / 0.60
            sc = 1.0
            y = lerp(-half_h + bev, half_h - bev, p)
            tv = p
        else:
            ang = ((vf - 0.80) / 0.20) * math.pi * 0.5
            sc = max(0.002, math.cos(ang))
            y = half_h - bev + bev * math.sin(ang)
            tv = 1.0
        a = lerp(w_bot, w_top, tv) * 0.5 * sc
        b = lerp(d_bot, d_top, tv) * 0.5 * sc
        sx, sz = superellipse(theta, a, b, super_n)
        return lx + sx, ly + y, lz + sz, uf, vf

    return build_quad_grid_object(name, 28, 12, eval_fn, col, materials=mat, wrap_u=True)


def build_mannequin_reference(col, wrist_anchors, mats):
    """Builds the stylized Roblox R15 clay/graphite dummy resting cleanly at Z = 0."""
    clay = mats["mannequin"]
    accent = mats["mannequin_accent"]

    # Iconic Rounded-Cylinder Roblox Head (Z = 1.72..2.16)
    def eval_head(i, j, n_u, n_v):
        uf = i / n_u
        theta = (1.0 - uf) * math.tau
        vf = j / n_v
        radius, half_h, bev = 0.210, 0.220, 0.072
        if vf < 0.25:
            ang = (vf / 0.25) * math.pi * 0.5
            r = max(0.001, (radius - bev) + bev * math.sin(ang))
            y = -(half_h - bev) - bev * math.cos(ang)
        elif vf <= 0.75:
            p = (vf - 0.25) / 0.50
            r = radius + 0.003 * math.sin(p * math.pi)
            y = lerp(-(half_h - bev), half_h - bev, p)
        else:
            ang = ((vf - 0.75) / 0.25) * math.pi * 0.5
            r = max(0.001, (radius - bev) + bev * math.cos(ang))
            y = (half_h - bev) + bev * math.sin(ang)
        return r * math.cos(theta), 1.94 + y, r * math.sin(theta), uf, vf

    build_quad_grid_object("Mannequin_Head", 40, 18, eval_head, col, materials=clay, wrap_u=True)
    build_rounded_limb("Mannequin_Neck", 0.208, 0.208, 0.224, 0.224, 0.165, (0.0, 1.675, -0.004), col, accent, 0.015, 2.0)
    build_rounded_limb("Mannequin_InnerTorso", 0.54, 0.25, 0.48, 0.23, 0.62, (0.0, 1.29, 0.0), col, accent, 0.045, 3.6)
    build_rounded_limb("Mannequin_Pelvis", 0.56, 0.26, 0.54, 0.25, 0.14, (0.0, 0.92, 0.0), col, accent, 0.025, 3.8)

    for side in (-1, 1):
        sfx = "L" if side > 0 else "R"
        lx = side * 0.168
        build_rounded_limb(f"Mannequin_UpperLeg_{sfx}", 0.266, 0.256, 0.250, 0.244, 0.42, (lx, 0.72, 0.0), col, clay)
        build_rounded_limb(f"Mannequin_Knee_{sfx}", 0.224, 0.220, 0.224, 0.220, 0.055, (lx, 0.515, 0.003), col, accent, 0.016, 3.4)
        build_rounded_limb(f"Mannequin_LowerLeg_{sfx}", 0.246, 0.240, 0.228, 0.226, 0.41, (lx, 0.315, 0.0), col, clay)
        build_rounded_limb(f"Mannequin_ShoeSole_{sfx}", 0.242, 0.315, 0.248, 0.322, 0.038, (lx, 0.019, 0.022), col, accent, 0.009, 3.8)
        build_rounded_limb(f"Mannequin_ShoeUpper_{sfx}", 0.222, 0.258, 0.236, 0.305, 0.108, (lx, 0.080, 0.018), col, clay, 0.026, 3.6)

    # Hands emerging concentrically from ribbed wrist cuffs
    for cuff_exit, end_t, end_n, end_b, side in wrist_anchors:
        sfx = "L" if side > 0 else "R"
        hand_obj = build_rounded_limb(f"Mannequin_Hand_{sfx}", 0.104, 0.096, 0.098, 0.088, 0.132, (0.0, 0.0, 0.0), col, clay, 0.024, 3.6)
        hand_pos_three = cuff_exit + end_t * 0.068
        hand_obj.location = to_blender(*hand_pos_three)
        # Align local -Z along Blender cuff exit tangent
        t_bl = to_blender(*end_t).normalized()
        hand_obj.rotation_mode = "QUATERNION"
        hand_obj.rotation_quaternion = Vector((0.0, 0.0, -1.0)).rotation_difference(t_bl)


# =============================================================================
# ROBLOX R15 ARMATURE, AUTOMATIC SKINNING & LAYERED CLOTHING CAGES
# =============================================================================

# Matches js/rigging-engine.js R15_BONE_DEFINITIONS 1:1 in Three.js coordinates (X, Y_up, Z_front)
R15_BONES_THREE = [
    ("LowerTorso",    None,           ( 0.000, 0.960,  0.000), ( 0.000, 1.320,  0.000)),
    ("UpperTorso",    "LowerTorso",   ( 0.000, 1.320,  0.000), ( 0.000, 1.720,  0.000)),
    ("Head",          "UpperTorso",   ( 0.000, 1.720,  0.000), ( 0.000, 2.160,  0.000)),
    ("LeftUpperArm",  "UpperTorso",   ( 0.445, 1.435, -0.010), ( 0.586, 1.152, -0.018)),
    ("LeftLowerArm",  "LeftUpperArm", ( 0.586, 1.152, -0.018), ( 0.638, 0.845,  0.032)),
    ("LeftHand",      "LeftLowerArm", ( 0.638, 0.845,  0.032), ( 0.654, 0.715,  0.046)),
    ("RightUpperArm", "UpperTorso",   (-0.445, 1.435, -0.010), (-0.586, 1.152, -0.018)),
    ("RightLowerArm", "RightUpperArm",(-0.586, 1.152, -0.018), (-0.638, 0.845,  0.032)),
    ("RightHand",     "RightLowerArm",(-0.638, 0.845,  0.032), (-0.654, 0.715,  0.046)),
]

R15_BONE_POS = {name: Vector(head) for name, _p, head, _t in R15_BONES_THREE}


def project_onto_segment_3d(p: Vector, a: Vector, b: Vector):
    ab = b - a
    len_sq = ab.length_squared
    if len_sq < 1e-8:
        return 0.0, (p - a).length
    t = (p - a).dot(ab) / len_sq
    tc = clamp(t, 0.0, 1.0)
    closest = a + ab * tc
    return t, (p - closest).length


def classify_rig_zone(name: str) -> str:
    if "HoodUp_CollarBase" in name:
        return "collar"
    if "HoodUp" in name:
        return "hood_up"
    if "HoodDown" in name or "NeckLiner" in name or "CrewneckCollar" in name or "BomberCollar" in name or "HighCollar" in name:
        return "collar"
    if "CloakHemLining" in name:
        return "cloak_skirt"
    if "ZipperSlider" in name or "ZipperPull" in name:
        return "zipper_pull"
    if "Zipper" in name:
        return "zipper"
    if "Drawstring" in name or "Grommet" in name or "Aglet" in name:
        return "drawstring"
    if "SleeveLining_L" in name or "Cuff_L" in name:
        return "cuff_left"
    if "SleeveLining_R" in name or "Cuff_R" in name:
        return "cuff_right"
    if "Sleeve_L" in name:
        return "sleeve_left"
    if "Sleeve_R" in name:
        return "sleeve_right"
    if "WaistRib" in name:
        return "waist_rib"
    if "KangarooPocket" in name or "SplitPocket" in name:
        return "pocket"
    if "Torso" in name and name.startswith("Hoodie_"):
        return "torso"
    if name in ("Hoodie_InnerCage", "Hoodie_OuterCage"):
        return "cage"
    if name == "Mannequin_Head":
        return "mannequin_head"
    if name == "Mannequin_Neck":
        return "mannequin_neck"
    if name in ("Mannequin_InnerTorso", "Mannequin_Pelvis"):
        return "mannequin_torso"
    if name == "Mannequin_Hand_L":
        return "mannequin_hand_left"
    if name == "Mannequin_Hand_R":
        return "mannequin_hand_right"
    return "static"


def compute_vertex_weights_py(zone: str, p: Vector, smoothness: float):
    """Computes normalized anatomical R15 weights (max 4 bones, sum === 1.0) in Three.js space."""
    sm = clamp(smoothness, 0.1, 1.0)
    b_low = R15_BONE_POS["LowerTorso"]
    b_up = R15_BONE_POS["UpperTorso"]
    b_hd = R15_BONE_POS["Head"]

    spine_mid = 0.5 * (b_low.y + b_up.y)
    spine_half = max(0.08, (b_up.y - b_low.y) * lerp(0.35, 0.78, sm))
    spine_t = smoothstep(spine_mid - spine_half, spine_mid + spine_half, p.y)

    if zone == "cloak_skirt":
        raw = [("LowerTorso", 1.0)]
    elif zone == "waist_rib":
        w_up = smoothstep(b_low.y - 0.02, b_low.y + 0.14, p.y) * lerp(0.06, 0.22, sm)
        raw = [("LowerTorso", 1.0 - w_up), ("UpperTorso", w_up)]
    elif zone in ("pocket", "zipper", "mannequin_torso"):
        raw = [("LowerTorso", 1.0 - spine_t), ("UpperTorso", spine_t)]
    elif zone == "zipper_pull":
        raw = [("UpperTorso", 1.0)]
    elif zone == "torso":
        arm_name = "LeftUpperArm" if p.x >= 0.0 else "RightUpperArm"
        b_sh = R15_BONE_POS[arm_name]
        sh_x = max(0.28, abs(b_sh.x))
        h_mask = smoothstep(sh_x - lerp(0.09, 0.16, sm), sh_x + 0.05, abs(p.x))
        v_mask = smoothstep(b_sh.y - lerp(0.11, 0.18, sm), b_sh.y + 0.04, p.y)
        n_rel = 1.0 - smoothstep(b_hd.y - 0.14, b_hd.y - 0.03, p.y) * (1.0 - smoothstep(0.22, 0.36, abs(p.x)))
        w_arm = h_mask * v_mask * n_rel * lerp(0.30, 0.46, sm)
        sc = 1.0 - w_arm
        raw = [("LowerTorso", (1.0 - spine_t) * sc), ("UpperTorso", spine_t * sc)]
        if w_arm > 1e-4:
            raw.append((arm_name, w_arm))
    elif zone == "drawstring":
        w_lo = (1.0 - smoothstep(b_up.y - 0.14, b_up.y + 0.12, p.y)) * 0.25
        raw = [("UpperTorso", 1.0 - w_lo), ("LowerTorso", w_lo)]
    elif zone == "collar":
        w_h = smoothstep(b_hd.y - 0.04, b_hd.y + 0.08, p.y) * lerp(0.06, 0.18, sm)
        raw = [("UpperTorso", 1.0 - w_h), ("Head", w_h)]
    elif zone == "hood_up":
        th = lerp(0.045, 0.11, sm)
        ht = smoothstep(b_hd.y - 0.03 - th * 0.5, b_hd.y + 0.07 + th, p.y)
        raw = [("UpperTorso", 1.0 - ht), ("Head", ht)]
    elif zone in ("sleeve_left", "sleeve_right", "cuff_left", "cuff_right"):
        is_left = zone.endswith("_left")
        n_up = "LeftUpperArm" if is_left else "RightUpperArm"
        n_lo = "LeftLowerArm" if is_left else "RightLowerArm"
        n_hd = "LeftHand" if is_left else "RightHand"
        b_sh, b_el, b_wr = R15_BONE_POS[n_up], R15_BONE_POS[n_lo], R15_BONE_POS[n_hd]

        t_root, _ = project_onto_segment_3d(p, Vector((b_up.x, b_sh.y, b_sh.z)), b_sh)
        sh_spread = lerp(0.09, 0.24, sm)
        arm_eng = smoothstep(1.0 - sh_spread * 1.4, 1.0 + sh_spread * 0.75, t_root)
        w_torso = 0.0 if zone.startswith("cuff_") else (1.0 - arm_eng) * 0.90

        t_up, d_up = project_onto_segment_3d(p, b_sh, b_el)
        t_lo, d_lo = project_onto_segment_3d(p, b_el, b_wr)
        if t_up <= 1.0 and t_lo <= 0.0:
            arm_p = clamp(t_up, 0.0, 1.0)
        elif t_lo >= 0.0 and t_up >= 1.0:
            arm_p = 1.0 + clamp(t_lo, 0.0, 1.25)
        else:
            arm_p = clamp(t_up, 0.0, 1.0) if d_up <= d_lo else 1.0 + clamp(t_lo, 0.0, 1.25)

        el_half = lerp(0.12, 0.34, sm)
        el_t = smoothstep(1.0 - el_half, 1.0 + el_half, arm_p)
        wr_start = 1.62 if zone.startswith("cuff_") else 1.78
        wr_t = smoothstep(wr_start, 2.08, arm_p) * (0.85 if zone.startswith("cuff_") else 0.35)

        rem = 1.0 - w_torso
        w_ua = rem * (1.0 - el_t)
        w_fa = rem * el_t
        raw = [
            ("UpperTorso", w_torso),
            (n_up, w_ua),
            (n_lo, w_fa * (1.0 - wr_t)),
            (n_hd, w_fa * wr_t),
        ]
    elif zone == "cage":
        b_sh = R15_BONE_POS["LeftUpperArm" if p.x >= 0.0 else "RightUpperArm"]
        if abs(p.x) > abs(b_sh.x) + 0.025 and p.y < b_sh.y + 0.14:
            return compute_vertex_weights_py("sleeve_left" if p.x >= 0.0 else "sleeve_right", p, sm)
        return compute_vertex_weights_py("torso", p, sm)
    elif zone == "mannequin_head":
        raw = [("Head", 1.0)]
    elif zone == "mannequin_neck":
        t = smoothstep(b_hd.y - 0.10, b_hd.y + 0.02, p.y)
        raw = [("UpperTorso", 1.0 - t), ("Head", t)]
    elif zone == "mannequin_hand_left":
        raw = [("LeftHand", 1.0)]
    elif zone == "mannequin_hand_right":
        raw = [("RightHand", 1.0)]
    else:
        raw = [("UpperTorso", 1.0)]

    # Normalize top 4 positive weights so sum === 1.0
    merged = {}
    for bname, w in raw:
        if w > 1e-5:
            merged[bname] = merged.get(bname, 0.0) + w
    top = sorted(merged.items(), key=lambda kv: kv[1], reverse=True)[:4]
    total = sum(w for _, w in top)
    if total <= 1e-8:
        return [("UpperTorso", 1.0)]
    return [(bn, w / total) for bn, w in top]


def build_r15_armature(col):
    """Creates a Roblox R15 upper-body Armature in Blender Z-up coordinates."""
    arm_data = bpy.data.armatures.new("Roblox_R15_Armature")
    arm_data.display_type = "OCTAHEDRAL"
    arm_obj = bpy.data.objects.new("Roblox_R15_Armature", arm_data)
    col.objects.link(arm_obj)
    arm_obj.show_in_front = True

    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="EDIT")
    edit_bones = arm_data.edit_bones
    created_bones = {}

    for name, parent_name, head_three, tail_three in R15_BONES_THREE:
        eb = edit_bones.new(name)
        eb.head = to_blender(*head_three)
        eb.tail = to_blender(*tail_three)
        eb.use_deform = True
        created_bones[name] = eb

    for name, parent_name, _h, _t in R15_BONES_THREE:
        if parent_name and parent_name in created_bones:
            eb = created_bones[name]
            eb.parent = created_bones[parent_name]
            # Connect consecutive chain bones where child head == parent tail
            eb.use_connect = (eb.head - eb.parent.tail).length < 1e-4

    bpy.ops.object.mode_set(mode="OBJECT")
    return arm_obj


def apply_r15_skinning(arm_obj, objects, smoothness: float):
    """Assigns smooth anatomical R15 Vertex Groups & Armature modifiers to mesh objects."""
    bpy.context.view_layer.update()
    for obj in objects:
        if obj.type != "MESH" or not obj.data:
            continue
        zone = classify_rig_zone(obj.name)
        if zone == "static":
            continue

        vgroups = {}
        for bname, _, _, _ in R15_BONES_THREE:
            vg = obj.vertex_groups.get(bname) or obj.vertex_groups.new(name=bname)
            vgroups[bname] = vg

        world_mat = obj.matrix_world
        for vert in obj.data.vertices:
            wp_bl = world_mat @ vert.co
            # Convert Blender (X, Y_back, Z_up) back to Three.js (X, Y_up, Z_front)
            p_three = Vector((wp_bl.x, wp_bl.z, -wp_bl.y))
            for bname, weight in compute_vertex_weights_py(zone, p_three, smoothness):
                vgroups[bname].add([vert.index], weight, "REPLACE")

        # Parent to Armature and add Armature modifier at top of stack (before Subsurf)
        obj.parent = arm_obj
        obj.matrix_parent_inverse = arm_obj.matrix_world.inverted()
        arm_mod = obj.modifiers.new(name="R15_Armature", type="ARMATURE")
        arm_mod.object = arm_obj
        arm_mod.use_vertex_groups = True


def build_layered_clothing_cage_mesh(name: str, scale_offset: float, col, mat):
    """Builds a clean Roblox Layered Clothing Cage mesh (torso + dropped sleeves)."""
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    col.objects.link(obj)
    mesh.materials.append(mat)
    obj.display_type = "WIRE"

    bm = bmesh.new()
    rad_sc = 1.0 + scale_offset

    # 1. Torso cage shell (y = 0.865 -> 1.68)
    t_nu, t_nv = 20, 12
    t_verts = [[None] * t_nu for _ in range(t_nv + 1)]
    for j in range(t_nv + 1):
        vf = j / t_nv
        for i in range(t_nu):
            theta = (1.0 - i / t_nu) * math.tau
            x, y, z = eval_torso_surface(theta, vf)
            y_base = lerp(0.865, y, vf / 0.12) if vf < 0.12 else y
            y_adj = y_base + (scale_offset * 0.22 if vf > 0.82 else 0.0)
            t_verts[j][i] = bm.verts.new(to_blender(x * rad_sc, y_adj, z * rad_sc))

    for j in range(t_nv):
        for i in range(t_nu):
            inext = (i + 1) % t_nu
            f = bm.faces.new((t_verts[j][i], t_verts[j][inext], t_verts[j + 1][inext], t_verts[j + 1][i]))
            f.smooth = True

    # 2. Left & Right sleeve cage tubes
    s_nu, s_nv = 12, 10
    for side in (-1, 1):
        pts = [
            Vector((side * 0.34, 1.445, -0.008)),
            Vector((side * 0.48, 1.402, -0.010)),
            Vector((side * 0.56, 1.265, -0.016)),
            Vector((side * 0.59, 1.135, -0.018)),
            Vector((side * 0.62, 0.965,  0.012)),
            Vector((side * 0.642, 0.825, 0.035)),
        ]
        frames = compute_sleeve_frames(pts, s_nv)
        s_verts = [[None] * s_nu for _ in range(s_nv + 1)]
        for j in range(s_nv + 1):
            t = j / s_nv
            c_pt, _tv, nv_v, bv_v = frames[j]
            base_r = lerp(0.145, 0.136, t / 0.78) if t < 0.78 else lerp(0.136, 0.086, (t - 0.78) / 0.22)
            r = base_r * (1.0 + scale_offset * 1.15)
            for i in range(s_nu):
                phi = (i / s_nu) * math.tau
                pos = c_pt + nv_v * (math.cos(phi) * r) + bv_v * (math.sin(phi) * r * 1.04)
                s_verts[j][i] = bm.verts.new(to_blender(pos.x, pos.y, pos.z))

        for j in range(s_nv):
            for i in range(s_nu):
                inext = (i + 1) % s_nu
                f = bm.faces.new((s_verts[j][i], s_verts[j][inext], s_verts[j + 1][inext], s_verts[j + 1][i]))
                f.smooth = True

    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    set_smooth_shading(obj)
    return obj


def build_layered_clothing_cages(col):
    """Creates Hoodie_InnerCage & Hoodie_OuterCage matching Roblox Layered Clothing specs."""
    inner_mat = create_mannequin_material("Mat_Cage_Inner", "#38bdf8", 0.35)
    outer_mat = create_mannequin_material("Mat_Cage_Outer", "#f472b6", 0.35)
    inner_cage = build_layered_clothing_cage_mesh("Hoodie_InnerCage", -0.055, col, inner_mat)
    outer_cage = build_layered_clothing_cage_mesh("Hoodie_OuterCage", 0.065, col, outer_mat)
    return inner_cage, outer_cage


# =============================================================================
# STUDIO LIGHTING, CAMERA & OPTIONAL ROBLOX EXPORT HELPERS
# =============================================================================

def setup_studio_scene(col):
    """Creates a clean 3-point streetwear studio lighting rig + hero 3/4 camera."""
    scene = bpy.context.scene

    # Soft dark studio world ambient
    if scene.world is None:
        scene.world = bpy.data.worlds.new("StudioWorld")
    scene.world.use_nodes = True
    bg = scene.world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.025, 0.028, 0.042, 1.0)
        bg.inputs["Strength"].default_value = 0.7

    # Key, Fill, and Rim Area Lights
    light_specs = [
        ("Studio_KeyLight",  (2.4, -2.6, 3.2), (math.radians(52), 0, math.radians(42)),  190.0, 2.2, (1.00, 0.97, 0.94)),
        ("Studio_FillLight", (-2.6, -1.8, 2.1), (math.radians(66), 0, math.radians(-52)),  65.0, 2.8, (0.78, 0.86, 1.00)),
        ("Studio_RimLight",  (-0.5,  2.8, 2.8), (math.radians(122), 0, math.radians(168)), 150.0, 1.6, (0.72, 0.82, 1.00)),
    ]
    for l_name, loc, rot, energy, size, color in light_specs:
        ldata = bpy.data.lights.new(name=l_name, type="AREA")
        ldata.energy = energy
        ldata.size = size
        ldata.color = color
        lobj = bpy.data.objects.new(name=l_name, object_data=ldata)
        lobj.location = loc
        lobj.rotation_euler = rot
        col.objects.link(lobj)

    # Hero 3/4 Camera framed on torso/head
    cam_data = bpy.data.cameras.new("Studio_HeroCamera")
    cam_data.lens = 52.0
    cam_obj = bpy.data.objects.new("Studio_HeroCamera", cam_data)
    cam_obj.location = Vector((1.65, -3.15, 1.68))
    direction = Vector((0.0, 0.0, 1.24)) - cam_obj.location
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    col.objects.link(cam_obj)
    scene.camera = cam_obj

    # Subtle circular turntable shadow-catcher disc at Z = 0
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.25, depth=0.04, location=(0.0, 0.0, -0.02))
    pedestal = bpy.context.active_object
    pedestal.name = "Studio_Pedestal"
    set_smooth_shading(pedestal)
    pedestal.data.materials.append(create_mannequin_material("Mat_Studio_Pedestal", "#12151e", 0.68))
    link_object_to_collection(pedestal, col)


def select_collection_meshes(collections):
    if not isinstance(collections, (list, tuple)):
        collections = [collections]
    bpy.ops.object.select_all(action="DESELECT")
    for col in collections:
        if col is None:
            continue
        for obj in col.all_objects:
            if obj.type in {"MESH", "CURVE", "ARMATURE"} and obj.visible_get():
                obj.select_set(True)


def export_roblox_glb(filepath: str, hoodie_collection, cage_collection=None):
    """Exports the active Skinned 3D Hoodie + R15 Armature (and optional cages) as .GLB for Roblox Studio."""
    cols = [hoodie_collection] + ([cage_collection] if cage_collection is not None else [])
    select_collection_meshes(cols)
    os.makedirs(os.path.dirname(os.path.abspath(filepath)), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format="GLB",
        use_selection=True,
        export_apply=False,  # Preserve Armature skinning & R15 bones!
        export_skins=True,
        export_yup=True,
        export_materials="EXPORT",
    )
    print(f"[Roblox Hoodie] Exported Skinned GLB -> {filepath}")


def export_roblox_fbx(filepath: str, hoodie_collection, cage_collection=None):
    """Exports the active Skinned 3D Hoodie + R15 Armature (and optional cages) as .FBX for Roblox Studio."""
    cols = [hoodie_collection] + ([cage_collection] if cage_collection is not None else [])
    select_collection_meshes(cols)
    os.makedirs(os.path.dirname(os.path.abspath(filepath)), exist_ok=True)
    bpy.ops.export_scene.fbx(
        filepath=filepath,
        use_selection=True,
        object_types={"ARMATURE", "MESH"},
        use_mesh_modifiers=True,
        add_leaf_bones=False,
        apply_scale_options="FBX_SCALE_UNITS",
        axis_forward="-Z",
        axis_up="Y",
        path_mode="COPY",
        embed_textures=True,
    )
    print(f"[Roblox Hoodie] Exported Skinned FBX -> {filepath}")


def count_triangulated_faces(obj) -> int:
    """Returns exact triangle count after triangulation for Roblox UGC budget auditing."""
    if obj.type != "MESH" or not obj.data:
        return 0
    return sum(max(0, len(p.vertices) - 2) for p in obj.data.polygons)


def join_hoodie_into_single_ugc_mesh(objects, target_name: str, target_col, arm_obj=None):
    """
    Joins all active hoodie parts into ONE single Roblox UGC mesh (`Roblox_Hoodie_UGC`),
    preserving every material slot, UVMap, and R15 Vertex Group / Armature skinning.
    """
    valid = [o for o in objects if o is not None and o.type == "MESH"]
    if not valid:
        return None

    # Ensure every part is temporarily unhidden and in target collection before join
    bpy.ops.object.select_all(action="DESELECT")
    for obj in valid:
        obj.hide_viewport = False
        obj.select_set(True)
    bpy.context.view_layer.objects.active = valid[0]
    bpy.ops.object.join()

    merged = bpy.context.view_layer.objects.active
    merged.name = target_name
    if merged.data:
        merged.data.name = target_name
    link_object_to_collection(merged, target_col)

    # Ensure a single clean Armature modifier if rigged
    if arm_obj is not None:
        arm_mods = [m for m in merged.modifiers if m.type == "ARMATURE"]
        for extra in arm_mods[1:]:
            merged.modifiers.remove(extra)
        if not arm_mods:
            arm_mod = merged.modifiers.new(name="R15_Armature", type="ARMATURE")
            arm_mod.object = arm_obj
            arm_mod.use_vertex_groups = True
        merged.parent = arm_obj
        merged.matrix_parent_inverse = arm_obj.matrix_world.inverted()

    set_smooth_shading(merged)
    return merged


# =============================================================================
# MAIN ENTRY POINT
# =============================================================================

def main():
    if CONFIG["CLEAR_SCENE"]:
        clear_scene()

    mode_key = str(CONFIG.get("DETAIL_MODE", DETAIL_MODE)).upper()
    if mode_key not in DETAIL_PRESETS:
        mode_key = "UGC_4K"
    dcfg = DETAIL_PRESETS[mode_key]

    garment_type = str(CONFIG.get("GARMENT_TYPE", GARMENT_TYPE)).lower()
    if garment_type not in ("hoodie", "crewneck", "jacket-hood", "jacket", "cloak-hood", "cloak"):
        garment_type = "hoodie"
    has_hood = garment_type in ("hoodie", "jacket-hood", "cloak-hood")
    is_cloak = garment_type in ("cloak-hood", "cloak")
    is_zip_jacket = garment_type in ("jacket-hood", "jacket")

    sub_vp = dcfg["subsurf_vp"]
    sub_rn = dcfg["subsurf_rn"]
    colors = CONFIG["COLORS"]
    rough = CONFIG["FABRIC_ROUGHNESS"]
    hood_up = bool(CONFIG["HOOD_UP_DEFAULT"]) if has_hood else False

    # Collections for clean Blender Outliner organization
    col_hoodie = get_or_create_collection("Roblox_3D_Hoodie")
    col_hood_down = get_or_create_collection("Hood_Down_State", parent=col_hoodie) if has_hood else None
    col_hood_up = get_or_create_collection("Hood_Up_State", parent=col_hoodie) if has_hood else None

    # Create PBR Material Library (with independent Left & Right sleeve slots!)
    mats = {
        "body": create_fleece_material("Mat_Hoodie_Body", colors["body"], rough),
        "front": create_fleece_material("Mat_Hoodie_FrontPrint", colors["body"], rough, add_graphic_slot=True),
        "back": create_fleece_material("Mat_Hoodie_BackPrint", colors["body"], rough, add_graphic_slot=True),
        "sleeve_left": create_fleece_material("Mat_Hoodie_Sleeve_L", colors["sleeve"], rough, add_graphic_slot=True),
        "sleeve_right": create_fleece_material("Mat_Hoodie_Sleeve_R", colors["sleeve"], rough, add_graphic_slot=True),
        "rib": create_fleece_material("Mat_Hoodie_Rib", colors["rib"], clamp(rough + 0.04, 0.2, 1.0), ribbed=True, bump_strength=0.26),
        "lining": create_fleece_material("Mat_Hoodie_Lining", colors["lining"], clamp(rough + 0.02, 0.2, 1.0)),
        "pocket": create_fleece_material("Mat_Hoodie_Pocket", colors["pocket"], rough),
        "shadow_interior": create_fleece_material("Mat_Hoodie_PocketShadow", "#06070a", 0.96, bump_strength=0.05),
        "drawstring": create_fleece_material("Mat_Hoodie_Drawstring", colors["drawstring"], clamp(rough + 0.06, 0.2, 1.0), ribbed=True, weave_scale=240.0, bump_strength=0.22),
        "metal": create_metal_material("Mat_Hoodie_MetalHardware", colors["metal"]),
        "mannequin": create_mannequin_material("Mat_Mannequin_Clay", colors["mannequin"], 0.48),
        "mannequin_accent": create_mannequin_material("Mat_Mannequin_Accent", colors["mannequin_accent"], 0.62),
    }

    # Build Garment Components (Cloak silhouettes vs Standard Tops)
    pocket_objs = []
    zipper_objs = []
    collar_objs = []
    hood_down_objs = []
    hood_up_objs = []
    hardware_objs = []
    hem_objs = []

    if is_cloak:
        torso, neck_liner, hem_lin = build_cloak_body(col_hoodie, mats, dcfg)
        hem_objs = [hem_lin]
        sleeve_r, cuff_r, anchor_r = build_cloak_sleeve(-1, col_hoodie, mats, dcfg)
        sleeve_l, cuff_l, anchor_l = build_cloak_sleeve(1, col_hoodie, mats, dcfg)
        zipper_objs = build_cloak_zipper(col_hoodie, mats, garment_type == "cloak", dcfg)
        if has_hood:
            hood_down_objs = list(build_hood_down(col_hood_down, mats, dcfg))
            hood_up_objs = list(build_hood_up(col_hood_up, mats, dcfg, deep_cloak=True))
        else:
            collar_objs = [build_high_stand_collar(col_hoodie, mats, dcfg)]
    else:
        torso, neck_liner = build_torso(col_hoodie, mats, dcfg)
        hem_objs = [build_waist_rib(col_hoodie, mats, dcfg)]
        sleeve_r, cuff_r, anchor_r = build_sleeve_and_cuff(-1, col_hoodie, mats, dcfg)
        sleeve_l, cuff_l, anchor_l = build_sleeve_and_cuff(1, col_hoodie, mats, dcfg)

        if garment_type == "hoodie":
            pocket_objs = list(build_kangaroo_pocket(col_hoodie, mats, dcfg))
        elif is_zip_jacket:
            pocket_objs = build_split_pockets(col_hoodie, mats, dcfg)
            zipper_objs = build_zipper_assembly(col_hoodie, mats, garment_type == "jacket", dcfg)

        if has_hood:
            hood_down_objs = list(build_hood_down(col_hood_down, mats, dcfg))
            hood_up_objs = list(build_hood_up(col_hood_up, mats, dcfg, deep_cloak=False))
            hardware_objs = build_drawstrings_and_hardware(col_hoodie, mats, dcfg)
        else:
            collar_objs = [build_rib_collar("bomber" if garment_type == "jacket" else "crewneck", col_hoodie, mats, dcfg)]

    # Optional Roblox Layered Clothing Cages (Hoodie_InnerCage & Hoodie_OuterCage)
    col_cages = None
    cage_objs = []
    if CONFIG["INCLUDE_LAYERED_CAGES"]:
        col_cages = get_or_create_collection("Roblox_Layered_Cages")
        cage_objs = list(build_layered_clothing_cages(col_cages))

    # Optional Stylized Roblox R15 Reference Mannequin
    col_mannequin = None
    if CONFIG["INCLUDE_MANNEQUIN"]:
        col_mannequin = get_or_create_collection("Roblox_R15_Mannequin")
        build_mannequin_reference(col_mannequin, [anchor_r, anchor_l], mats)

    # Build Real Roblox R15 Armature & Apply Smooth Anatomical Skin Weights BEFORE Subdivision!
    arm_obj = None
    if CONFIG["INCLUDE_R15_ARMATURE"]:
        arm_obj = build_r15_armature(col_hoodie)
        skin_targets = [
            torso, neck_liner, *hem_objs,
            sleeve_r, cuff_r, sleeve_l, cuff_l,
            *pocket_objs, *zipper_objs, *collar_objs,
            *hood_down_objs, *hood_up_objs, *hardware_objs, *cage_objs,
        ]
        if col_mannequin is not None:
            skin_targets.extend(list(col_mannequin.all_objects))
        apply_r15_skinning(arm_obj, skin_targets, CONFIG["WEIGHT_SMOOTHNESS"])

    # In UGC_4K mode: join active visible garment parts into ONE single `Roblox_Hoodie_UGC` mesh!
    active_hood_objs = (hood_up_objs if hood_up else hood_down_objs) if has_hood else []
    inactive_col = (col_hood_down if hood_up else col_hood_up) if has_hood else None

    if dcfg["join_single_mesh"]:
        active_parts = [
            torso, neck_liner, *hem_objs,
            sleeve_r, cuff_r, sleeve_l, cuff_l,
            *pocket_objs, *zipper_objs, *collar_objs,
            *active_hood_objs, *hardware_objs,
        ]
        ugc_mesh = join_hoodie_into_single_ugc_mesh(active_parts, "Roblox_Hoodie_UGC", col_hoodie, arm_obj)
        if inactive_col is not None:
            inactive_col.hide_viewport = True
            inactive_col.hide_render = True
        tri_count = count_triangulated_faces(ugc_mesh) if ugc_mesh else 0
        print(f"[Roblox Garment] Type={garment_type} | Mode=UGC_4K | Single Mesh 'Roblox_Hoodie_UGC' = {tri_count} triangles (Roblox limit: 4,000)")
    else:
        subsurf_targets = [
            torso, *hem_objs, sleeve_r, cuff_r, sleeve_l, cuff_l,
            *pocket_objs, *collar_objs, *hood_down_objs, *hood_up_objs,
        ]
        for obj in subsurf_targets:
            add_subsurf_modifier(obj, sub_vp, sub_rn)
        if has_hood:
            col_hood_down.hide_viewport = hood_up
            col_hood_down.hide_render = hood_up
            col_hood_up.hide_viewport = not hood_up
            col_hood_up.hide_render = not hood_up
        print(f"[Roblox Garment] Type={garment_type} | Mode=STUDIO_HD | Modular Subsurf garment generated.")

    if col_cages is not None:
        show_cages = bool(CONFIG["SHOW_CAGES_BY_DEFAULT"])
        col_cages.hide_viewport = not show_cages
        col_cages.hide_render = not show_cages

    # Optional Studio Lighting & Camera
    if CONFIG["CREATE_STUDIO_SCENE"]:
        col_studio = get_or_create_collection("Studio_Rig")
        setup_studio_scene(col_studio)

    # Optional Smart UV Project for custom edits (Torso/Sleeves already have clean seam UVs)
    if CONFIG["SMART_UV_AUX_PARTS"] and not dcfg["join_single_mesh"]:
        for obj in (*pocket_objs, *collar_objs, *hood_down_objs, *hood_up_objs):
            bpy.ops.object.select_all(action="DESELECT")
            obj.select_set(True)
            bpy.context.view_layer.objects.active = obj
            bpy.ops.object.mode_set(mode="EDIT")
            bpy.ops.mesh.select_all(action="SELECT")
            bpy.ops.uv.smart_project(angle_limit=math.radians(66.0), island_margin=0.02)
            bpy.ops.object.mode_set(mode="OBJECT")

    # Optional automatic Roblox Studio export
    if CONFIG["AUTO_EXPORT_GLB_PATH"]:
        export_roblox_glb(CONFIG["AUTO_EXPORT_GLB_PATH"], col_hoodie, col_cages if CONFIG["SHOW_CAGES_BY_DEFAULT"] else None)
    if CONFIG["AUTO_EXPORT_FBX_PATH"]:
        export_roblox_fbx(CONFIG["AUTO_EXPORT_FBX_PATH"], col_hoodie, col_cages if CONFIG["SHOW_CAGES_BY_DEFAULT"] else None)

    # -------------------------------------------------------------------------
    # QUICK MANUAL EXPORT EXAMPLES (Uncomment to export immediately on run):
    #   export_roblox_glb(r"C:\Projact\roblox-3d-hoodie\roblox_hoodie_ugc4k.glb", col_hoodie)
    #   export_roblox_glb(r"C:\Projact\roblox-3d-hoodie\roblox_hoodie_layered.glb", col_hoodie, col_cages)
    #   export_roblox_fbx(r"C:\Projact\roblox-3d-hoodie\roblox_hoodie_ugc4k.fbx", col_hoodie)
    # -------------------------------------------------------------------------
    print("[Roblox Hoodie] Generation complete! Select Roblox_R15_Armature -> Pose Mode to test arm/torso bending.")


if __name__ == "__main__":
    main()
