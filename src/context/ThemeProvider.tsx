    import { useEffect, useState, type ReactNode } from "react";
    import { ThemeContext, type Theme } from "./ThemeContext";

    export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window === "undefined") return "dark";
        
        const savedTheme = localStorage.getItem("currentMode") as Theme | null;
        if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    });

    useEffect(() => {
        if (theme === "light") {
        document.body.classList.remove("dark");
        document.body.classList.add("light");
        } else {
        document.body.classList.remove("light");
        document.body.classList.add("dark");
        }

        localStorage.setItem("currentMode", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
        </ThemeContext.Provider>
    );
    }