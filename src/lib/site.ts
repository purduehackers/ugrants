export const site = "https://grants.purduehackers.com";
export const canonical = `${site}/`;

export const title =
    "Purdue Hackers µgrants: Student Project Microgrants up to $1,000";

export const description =
    "Up to $1,000 microgrants for Purdue students building personal hardware, PCB, embedded, and software projects. Open to everyone at Purdue with no application or club dues.";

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
            "Build at The Makerspace (BHEE 280N) inside the HIVE in Purdue's Electrical Engineering Building. Hack Night is every Friday at 8 PM. Purdue Hackers is the student community behind µgrants.",
    },
] as const;
