import Player from "../../../script/player";
declare module "godot" {
    interface ResourceTypes {
        "res://scene/player.tscn": PackedScene<Player>;
    }
}
