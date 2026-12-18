// import Project, {ProjectType} from "./Project.js";
// import ProjectsList from "./ProjectsList.js";
// import ValueIsInEnum from "./ValueIsInEnum.js";



// // JavaScript does not have enum
// const ProjectCategory = Object.freeze({
//     PROUD_OF_THIS: "ProudOfThisProject",
//     GAME: "GameProject",
//     NOT_GAME: "Not-gameProject"
// });



const Projects = [
    {
        Name: "Shiplogging",
        Description: "Play as a worker at a signal station, recording some information about passing ships by communicating with them using international maritime signal flags.",
        ImagePath: "assets/images/Shiplogging/cover_image_630_500.png",
        Tags: ["Game", "Godot", "Solo"],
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
    }
]

const ProjectEntryContainer = document.getElementById("ProjectEntryContainer");
const ProudOfTheseButton = document.getElementById("ProudOfThese");
const GamesButton = document.getElementById("Games");
const NotGamesButton = document.getElementById("Not-games");

const ProjectShowcaseButtons = [ProudOfTheseButton, GamesButton, NotGamesButton];

const SelectedButtonClassString = "SelectedButton";
const ProjectEntryClassString = "ProjectEntry";
const TitleAndLinksContainerClassString = "TitleAndLinksContainer";
const DescriptionAndTagsContainerClassString = "DescriptionAndTagsContainer";
const DescriptionClassString = "Description";
const TagsClassString = "Tags";



function CreateProjectEntry(Project) {
    let EntryDiv = document.createElement("div");
    let TitleAndLinksDiv = document.createElement("div");
    let CoverImage = document.createElement("img");
    let TitleHeader = document.createElement("h3");
    let LinksNav = document.createElement("nav");
    let DescriptionAndTagsDiv = document.createElement("div");
    let DescriptionParagraph = document.createElement("p");
    let TagsDiv = document.createElement("div");

    CoverImage.src = Project.ImagePath;
    TitleHeader.innerText = Project.Name;
    for (const Hyperlink of Project.Hyperlinks) {
        let AnchorElement = document.createElement("a");
        AnchorElement.href = Hyperlink.URL;
        AnchorElement.innerText = Hyperlink.Text;
        if (Hyperlink.ShouldOpenInNewWindow) {
            AnchorElement.target = "_blank";
            AnchorElement.relList.add("noopener");
            AnchorElement.relList.add("noreferrer");
        }
        LinksNav.appendChild(AnchorElement);
    }

    TitleAndLinksDiv.appendChild(CoverImage);
    TitleAndLinksDiv.appendChild(TitleHeader);
    TitleAndLinksDiv.appendChild(LinksNav);
    TitleAndLinksDiv.classList.add(TitleAndLinksContainerClassString);

    for (const Tag of Project.Tags) {
        let ParagraphElement = document.createElement("p");
        ParagraphElement.innerText = Tag;
        TagsDiv.appendChild(ParagraphElement);
    }
    TagsDiv.classList.add(TagsClassString);

    DescriptionParagraph.innerText = Project.Description;
    DescriptionParagraph.classList.add(DescriptionClassString);
    DescriptionAndTagsDiv.appendChild(DescriptionParagraph);
    DescriptionAndTagsDiv.appendChild(TagsDiv);
    DescriptionAndTagsDiv.classList.add(DescriptionAndTagsContainerClassString);
    
    EntryDiv.appendChild(TitleAndLinksDiv);
    EntryDiv.appendChild(DescriptionAndTagsDiv);
    EntryDiv.classList.add(ProjectEntryClassString);

    // Note that adding new property to an object in a const array is allowed, since the const is not reassigned.
    Project.EntryHTML = EntryDiv;
}


function ShowProjectsWithTags(RequestedTags) {
    ProjectEntryContainer.innerHTML = "";

    let RequestedProjects = Projects.filter(
        (Project) => { return RequestedTags.some( (RequestedTag) => {
            return Project.Tags.includes(RequestedTag);
        });}
    );

    for (const RequestedProject of RequestedProjects) {
        ProjectEntryContainer.appendChild(RequestedProject.EntryHTML);
    }
}


function HighlightClickedButton(ClickedButton) {
    ProjectShowcaseButtons.forEach(Button => {
        if (Button === ClickedButton) {
            Button.classList.add(SelectedButtonClassString);
        } else {
            Button.classList.remove(SelectedButtonClassString);
        }
    });
}


function RegisterOnClickEvent(Button, Listener) {
    if (!(Button instanceof HTMLButtonElement)) {
        throw new TypeError(Button + " is not a button element");
    }

    Button.addEventListener("click", Listener);
}

// Todo: replace these buttons with checkboxes
function OnProudOfTheseButtonClicked() {
    ShowProjectsWithTags(["Proud of this"]);
    HighlightClickedButton(ProudOfTheseButton);
}


function OnGamesButtonClicked() {
    ShowProjectsWithTags(["Game"]);
    HighlightClickedButton(GamesButton);
}


function OnNotGamesButtonClicked() {
    ShowProjectsWithTags(["Not game"]);
    HighlightClickedButton(NotGamesButton);
}



for (const Project of Projects) {
    CreateProjectEntry(Project);
}

RegisterOnClickEvent(ProudOfTheseButton, OnProudOfTheseButtonClicked);
RegisterOnClickEvent(GamesButton, OnGamesButtonClicked);
RegisterOnClickEvent(NotGamesButton, OnNotGamesButtonClicked);

ProudOfTheseButton.click();
