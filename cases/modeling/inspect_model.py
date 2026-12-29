"""Reopen the saved .blend and check its fully evaluated geometry."""
import bpy
import bmesh

vase = bpy.data.objects["Celadon | profile"]
evaluated = vase.evaluated_get(bpy.context.evaluated_depsgraph_get())
mesh = evaluated.to_mesh()
result = bmesh.new()
result.from_mesh(mesh)
width = max(v.co.x for v in result.verts) - min(v.co.x for v in result.verts)
print(f"Maximum diameter: {width:.2f} mm")
print(f"Faces: {len(result.faces)}")
print(f"Non-manifold edges: {sum(not e.is_manifold for e in result.edges)}")
assert all(e.is_manifold for e in result.edges), "Open or non-manifold edge"
assert len(result.verts) - len(result.edges) + len(result.faces) == 2, "Check the topology"
assert result.calc_volume(signed=True) > 0, "Check the normals"
result.free()
evaluated.to_mesh_clear()
