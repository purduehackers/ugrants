export const site = "https://grants.purduehackers.com";
export const canonical = `${site}/`;

export const title =
    "Purdue Hackers µgrants: Student Project Microgrants up to $1,000";

export const description =
    "Apply for up to $1,000 to build a personal project at Purdue. See funded hardware, software and art projects. Students of any major can apply.";

export const faqs = [
    {
        question: "who can apply?",
        answer:
            "Open to everyone at Purdue, including ECE, MechE, CS, CompE, designers, artists, and any other major. No club application or dues.",
    },
    {
        question: "how much funding can you get?",
        answer:
            "Up to $1,000 per project, backed by The Afterhours Foundation, Inc., a 501(c)(3) nonprofit.",
    },
    {
        question: "what can µgrants pay for?",
        answer:
            "PCBs, microcontrollers, sensors, mechanical parts, 3D printing filament, compute/API credits, and other components for creative technical personal projects.",
    },
    {
        question: "where can i build my project?",
        answer:
            "Meet other builders at Hack Night on Fridays at 8 PM. For tools and 3D printing, check staffed hours at The Makerspace in BHEE 280N inside the HIVE.",
    },
] as const;

export function projectPath(id: string) {
    return `/projects/${encodeURIComponent(id)}`;
}
