declare const process: any;

interface Course {
    id: string;
    title: string;
    category: "web" | "programming" | "design";
    month: number; // 1–12
}

const catalog: Array<Course> = [
    { id: "web101",  title: "Web Development Basics",   category: "web",         month: 2 },
    { id: "prog101", title: "Programming Fundamentals", category: "programming", month: 3 },
    { id: "des101",  title: "Interface Design",         category: "design",      month: 3 },
    { id: "web201",  title: "Accessible Web Forms",     category: "web",         month: 4 },
    { id: "prog201", title: "TypeScript Basics",        category: "programming", month: 5 },
];

function formatCourse(course: Course): string {
    return `${course.id} | ${course.title} | ${course.category} | Month ${course.month}`;
}

function printCourses(courses: Course[]): void {
    if (courses.length === 0) {
        console.log("No courses found.");
        return;
    }
    for (const course of courses) {
        console.log(formatCourse(course));
    }
}

function listCourses(): void {
    printCourses(catalog);
}

function filterCourses(text: string): void {
    const needle = text.toLowerCase();
    const matches = catalog.filter(
        (course) =>
            course.title.toLowerCase().includes(needle) ||
            course.category.toLowerCase().includes(needle)
    );
    printCourses(matches);
}

function findCourseById(id: string): Course | undefined {
    return catalog.find((course) => course.id === id);
}

function showDetails(id: string): void {
    const course = findCourseById(id);
    if (course === undefined) {
        console.log(`No course found with id "${id}".`);
        return;
    }
    console.log(formatCourse(course));
}

function coursesBetween(startMonth: number, endMonth: number): void {
    const matches = catalog.filter(
        (course) => course.month >= startMonth && course.month <= endMonth
    );
    printCourses(matches);
}


const args = process.argv.slice(2);
const command = args[0];

switch (command) {
    case "list":
        listCourses();
        break;

    case "filter": {
        const text = args[1];
        if (text === undefined) {
            console.log("Usage: filter <text>");
            break;
        }
        filterCourses(text);
        break;
    }

    case "details": {
        const id = args[1];
        if (id === undefined) {
            console.log("Usage: details <id>");
            break;
        }
        showDetails(id);
        break;
    }

    case "between": {
        const start = Number(args[1]);
        const end = Number(args[2]);
        if (Number.isNaN(start) || Number.isNaN(end)) {
            console.log("Usage: between <startMonth> <endMonth>");
            break;
        }
        coursesBetween(start, end);
        break;
    }

    default:
        console.log("Usage: node catalog.ts <list | filter <text> | details <id> | between <start> <end>>");
}