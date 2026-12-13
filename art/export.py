"""Export after editing the .blend. Camera and lights are provided by the game."""
import bpy,os
bpy.ops.export_scene.gltf(filepath=os.path.join(os.path.dirname(bpy.data.filepath),'../sando.glb'),export_format='GLB',export_cameras=False,export_lights=False,export_yup=True,export_extras=False)
