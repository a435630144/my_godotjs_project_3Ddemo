declare module "godot" {
    interface SceneNodes {
        "scene/player.tscn": {
            Pivot: Node3D<
                {
                    Character: Node3D<
                        {
                            Sphere_001: MeshInstance3D<{}>;
                        }
                    >;
                }
            >;
            CollisionShape3D: CollisionShape3D<{}>;
        };
    }
}
