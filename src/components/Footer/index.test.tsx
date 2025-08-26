import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { Footer } from "./index";

describe("Footer", () => {
  it("should render the footer component", () => {
    render(<Footer />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();
  });

  it("should render the logo image with correct attributes", () => {
    render(<Footer />);
    const logo = screen.getByAltText("Movie Blog Logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("width", "60");
    expect(logo).toHaveAttribute("height", "60");
  });

  it("should display the project title", () => {
    render(<Footer />);
    expect(screen.getByText("Movie Blog Project")).toBeInTheDocument();
  });

  it("should display the project description", () => {
    render(<Footer />);
    const description = screen.getByText(
      /Um blog dedicado a compartilhar análises/
    );
    expect(description).toBeInTheDocument();
  });

  it("should render the contact section", () => {
    render(<Footer />);
    expect(screen.getByText("Contato")).toBeInTheDocument();
  });

  it("should display contact information", () => {
    render(<Footer />);
    expect(screen.getByText("(12) 99745-2380")).toBeInTheDocument();
    expect(screen.getByText("joaoarruda.info@gmail.com")).toBeInTheDocument();
    expect(screen.getByText("Caçapava, SP")).toBeInTheDocument();
  });

  it("should display the copyright notice", () => {
    render(<Footer />);
    const copyright = screen.getByText(
      /© 2025 Movie Blog Project. Todos os direitos reservados./
    );
    expect(copyright).toBeInTheDocument();
    expect(copyright.parentElement).toHaveClass(
      "border-t",
      "border-slate-800",
      "pt-8",
      "text-center",
      "text-slate-400"
    );
  });
});
