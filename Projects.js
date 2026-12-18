import * as ProjectTags from "./ProjectTags.js";



const Projects = [
    {
        Name: "F(e)ast",
        Description: "Play as an alien trying to eat as much produce as possible in 20 seconds.",
        ImagePath: "assets/images/F(e)ast/CoverImage.png",
        Tags: [ProjectTags.GAME, ProjectTags.UNREAL, ProjectTags.SOLO, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/feast",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/F(e)ast.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Floppy Disk Orienteering",
        Description: "Navigate your way in a forest to collect floppy disks, but you are only given a map and compass.",
        ImagePath: "assets/images/Floppy Disk Orienteering/cover_image.png",
        Tags: [ProjectTags.GAME, ProjectTags.GODOT, ProjectTags.TEAM, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/floppy-disk-orienteering",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Floppy Disk Orienteering.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "laksa mana?",
        Description: "Serve different variations of laksa, all named after Malaysian states.",
        ImagePath: "assets/images/laksa mana/cover_image.png",
        Tags: [ProjectTags.GAME, ProjectTags.UNREAL, ProjectTags.SOLO],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/laksa-mana",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/laksa mana.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Time Mage",
        Description: "Play as a wizard cursed by demons to constantly age, having to slay them to get back lost time.",
        ImagePath: "assets/images/Time Mage/cover_image.png",
        Tags: [ProjectTags.GAME, ProjectTags.UNREAL, ProjectTags.TEAM],
        Hyperlinks: [
            {
                URL: "https://crimson-surge-games.itch.io/time-mage",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Time Mage.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Ministry of Spinning",
        Description: "Play as the minister of propaganda spinning war news into something positive.",
        ImagePath: "assets/images/Ministry of Spinning/cover_image.png",
        Tags: [ProjectTags.GAME, ProjectTags.GODOT, ProjectTags.SOLO],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/ministry-of-spinning",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Ministry of Spinning.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Shiplogging",
        Description: "Play as a worker at a signal station, recording some information about passing ships by communicating with them using international maritime signal flags.",
        ImagePath: "assets/images/Shiplogging/cover_image_630_500.png",
        Tags: [ProjectTags.GAME, ProjectTags.GODOT, ProjectTags.SOLO, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "https://ldjam.com/events/ludum-dare/59/shiplogging",
                Text: "Ludum Dare Jam entry",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "https://creeperxd.itch.io/shiplogging",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Shiplogging.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Godot stat bar",
        Description: "An augmented version of Godot's built-in progress bar, able to show change in value smoothly.",
        ImagePath: "assets/images/Godot stat bar/thumbnail.png",
        Tags: [ProjectTags.NOT_GAME, ProjectTags.GODOT, ProjectTags.SOLO, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "projects/Godot stat bar.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Godot 3D character controller",
        Description: "A customisable physics-based 3D character controller for Godot.",
        ImagePath: "assets/images/Godot 3D character controller/thumbnail.png",
        Tags: [ProjectTags.NOT_GAME, ProjectTags.GODOT, ProjectTags.SOLO, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "projects/Godot 3D character controller.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Preys in... what where is this?",
        Description: "Play as a cat hunting mice in some... strange places.",
        ImagePath: "assets/images/PIWWIT/cover_image.png",
        Tags: [ProjectTags.GAME, ProjectTags.GODOT, ProjectTags.SOLO],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/preys-in-what-where-is-this",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/PIWWIT.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Godot project template",
        Description: "A project template for Godot with some commonly used systems.",
        ImagePath: "assets/images/godot_icon.svg",
        Tags: [ProjectTags.NOT_GAME, ProjectTags.GODOT, ProjectTags.SOLO, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "projects/Godot project template.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Godot dialogue system",
        Description: "A simple dialogue system for Godot with just 2 data structures and a HUD.",
        ImagePath: "assets/images/Godot dialogue system/thumbnail.png",
        Tags: [ProjectTags.NOT_GAME, ProjectTags.GODOT, ProjectTags.SOLO, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "projects/Godot dialogue system.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Jiangshi",
        Description: "Explore a dead village.",
        ImagePath: "assets/images/Jiangshi/cover_image.png",
        Tags: [ProjectTags.GAME, ProjectTags.GODOT, ProjectTags.SOLO],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/jiangshi",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Jiangshi.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "GoGoDino Fun Zone",
        Description: "GoGoDino in a Roblox experience.",
        ImagePath: "assets/images/GoGoDino Fun Zone/icon.webp",
        Tags: [ProjectTags.GAME, ProjectTags.ROBLOX, ProjectTags.TEAM, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "https://www.roblox.com/games/93469484232713/Gogodino-Fun-Zone",
                Text: "Play on Roblox",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/GoGoDino Fun Zone.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "WebAR Model Displayer",
        Description: "Scan a QR code to display a model on it.",
        ImagePath: "assets/images/WebAR Model Displayer/thumbnail.jpeg",
        Tags: [ProjectTags.NOT_GAME, ProjectTags.SOLO],
        Hyperlinks: [
            {
                URL: "projects/WebAR Model Displayer/index.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Defender",
        Description: "Play as a defensive AI for the world server against the intrusion of a rogue AI in a tower defense.",
        ImagePath: "assets/images/Defender/cover_image.png",
        Tags: [ProjectTags.GAME, ProjectTags.GODOT, ProjectTags.SOLO],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/defender",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Defender.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Rolling Knight",
        Description: "Play as a knight cursed by a witch to be confined in a ball but can now manipulate certain objects by scaling them.",
        ImagePath: "assets/images/Rolling Knight/cover_image.png",
        Tags: [ProjectTags.GAME, ProjectTags.GODOT, ProjectTags.SOLO, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/rolling-knight",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Rolling Knight.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Dive and Scavenge",
        Description: "Play as a diver hired by a scavenger group to scavenge valuable items in an underground lake.",
        ImagePath: "assets/images/Dive and Scavenge/cover_image.png",
        Tags: [ProjectTags.GAME, ProjectTags.GODOT, ProjectTags.SOLO, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/dive-and-scavenge",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Dive and Scavenge.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Into the Hole",
        Description: "Slide a ball into a hole within 20 seconds.",
        ImagePath: "assets/images/Into the Hole/cover_image.jpg",
        Tags: [ProjectTags.GAME, ProjectTags.UNITY, ProjectTags.SOLO, ProjectTags.PROUD],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/into-the-hole",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Into the Hole.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Uncover",
        Description: "Are you alone? Uncover things as you go.",
        ImagePath: "assets/images/Uncover/cover_image.jpg",
        Tags: [ProjectTags.GAME, ProjectTags.UNITY, ProjectTags.SOLO],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/uncover",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Uncover.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    },
    {
        Name: "Rebels of the Order",
        Description: "Play as a rebel soldier against the authoritarian regime in a turn-based combat.",
        ImagePath: "assets/images/Rebels of the Order/cover_image.jpg",
        Tags: [ProjectTags.GAME, ProjectTags.UNITY, ProjectTags.SOLO],
        Hyperlinks: [
            {
                URL: "https://creeperxd.itch.io/rebels-of-the-order",
                Text: "Play on itch.io",
                ShouldOpenInNewWindow: true
            },
            {
                URL: "projects/Rebels of the Order.html",
                Text: "How I made this",
                ShouldOpenInNewWindow: false
            }
        ]
    }
]

export default Projects