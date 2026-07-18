import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { BrowserRouter } from "react-router-dom";
import Home from "../pages/Home";

describe("Home", () => {
  it("devrait afficher le Hero avec le titre principal", () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    expect(screen.getByText(/découvrir la boutique/i)).toBeInTheDocument();
  });
});
