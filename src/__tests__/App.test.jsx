import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "../App";

describe("App", () => {
  it("devrait afficher la barre de navigation", () => {
    render(<App />);
    expect(screen.getByText(/baby essentials hub/i)).toBeInTheDocument();
  });
});
