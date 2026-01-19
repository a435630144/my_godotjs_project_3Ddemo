declare module "godot" {
    interface SceneNodes {
        "scene/main.tscn": {
            DirectionalLight3D: DirectionalLight3D<{}>;
            Ground: StaticBody3D<
                {
                    CollisionShape3D: CollisionShape3D<{}>;
                    MeshInstance3D: MeshInstance3D<{}>;
                }
            >;
        };
    }
}
