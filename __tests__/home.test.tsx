import type { HTMLAttributes } from "react";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: Record<string, unknown>) => {
    const { alt, src, priority, ...rest } = props;
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...rest} alt={String(alt ?? "")} src={String(src ?? "")} />;
  },
}));

jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, initial, animate, transition, viewport, whileInView, ...rest }: HTMLAttributes<HTMLDivElement>) => (
      <div {...rest}>{children}</div>
    ),
    ul: ({ children, initial, animate, transition, viewport, whileInView, ...rest }: HTMLAttributes<HTMLUListElement>) => (
      <ul {...rest}>{children}</ul>
    ),
  },
}));

describe("Home page", () => {
  it("renders the Hero, About, and contact location copy", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: /Innovative High-Pressure Electrolyzer Design for the Green Hydrogen Future/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Rawicz, Poland, where we conduct our core R&D and prototype development/i),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Rawicz, Poland")[0]).toBeInTheDocument();
    expect(
      screen.getByText(/Rawicz, Poland \| InnoProtium P.S.A\./i),
    ).toBeInTheDocument();
  });
});
