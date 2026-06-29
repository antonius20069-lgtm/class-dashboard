import { Subject } from "@/types";

export const mockSubjects: Subject[] = [
    {
        id: "sub-101",
        name: "Introduction to Computer Science",
        code: "CS-101",
        department: "Computer Science and Engineering",
        description: "An introductory course covering foundational programming concepts, algorithms, and problem-solving using modern development tools.",
        careatedat: new Date().toISOString()
    },
    {
        id: "sub-204",
        name: "Linear Algebra & Applications",
        code: "MATH-204",
        department: "Mathematics",
        description: "Explores systems of linear equations, matrix operations, vector spaces, and eigenvalues, with practical applications in computer graphics and machine learning.",
        careatedat: new Date().toISOString()
    },
    {
        id: "sub-112",
        name: "Contemporary World Literature",
        code: "LIT-112",
        department: "Humanities",
        description: "A critical survey of influential 20th and 21st-century literature from diverse global cultures, focusing on themes of identity and globalization.",
        careatedat:new Date().toISOString()
    }
];