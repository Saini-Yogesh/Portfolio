import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import App from "./App";
import Form from "./components/Form/Form";
import { ThemeProvider } from "./ThemeContext";

const send = vi.hoisted(() => vi.fn());
vi.mock("@emailjs/browser", () => ({ default: { send } }));

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  }));
});

afterEach(() => {
  cleanup();
  history.replaceState(null, "", "/");
  localStorage.clear();
  send.mockReset();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test("renders the hero immediately and opens a direct Projects link", () => {
  history.replaceState(null, "", "/Portfolio/#Projects");
  const scroll = vi.fn(function () {
    expect(this.id).toBe("Projects");
  });
  Element.prototype.scrollIntoView = scroll;

  render(<ThemeProvider><App /></ThemeProvider>);

  expect(screen.getByRole("heading", { name: "I build things for the WEB" })).toBeVisible();
  expect(scroll).toHaveBeenCalledWith({ behavior: "instant" });
  expect(screen.getByRole("main")).toContainElement(screen.getByRole("region", { name: "Contact Me" }));
  expect(screen.getByRole("list", { name: "Core technologies" })).toBeVisible();
  delete Element.prototype.scrollIntoView;
});

test("opens and closes the menu with accessible controls and focuses Contact", () => {
  render(<ThemeProvider><App /></ThemeProvider>);

  const menu = screen.getByRole("button", { name: "Open menu" });
  fireEvent.click(menu);
  expect(menu).toHaveAttribute("aria-expanded", "true");
  fireEvent.keyDown(document, { key: "Escape" });
  expect(menu).toHaveFocus();
  expect(menu).toHaveAttribute("aria-expanded", "false");

  fireEvent.click(menu);
  fireEvent.click(screen.getByRole("link", { name: "Contact" }));
  expect(screen.getByRole("region", { name: "Contact Me" })).toHaveFocus();
  expect(menu).toHaveAttribute("aria-expanded", "false");

  fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
  expect(document.body).toHaveClass("light");
});

function fillForm() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Example Visitor" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "visitor@example.com" } });
  fireEvent.change(screen.getByLabelText("Message..."), { target: { value: "Hello!" } });
  return screen.getByRole("button", { name: "Submit" }).closest("form");
}

test("announces submission and sends only once while a request is in flight", async () => {
  let finish;
  send.mockImplementation(() => new Promise((resolve) => { finish = resolve; }));
  render(<Form />);
  const form = fillForm();
  fireEvent.submit(form);
  fireEvent.submit(form);
  expect(screen.getByRole("status")).toHaveTextContent("Sending your message");
  await vi.waitFor(() => expect(send).toHaveBeenCalledTimes(1));
  finish();
  expect(await screen.findByText("Message sent successfully!")).toBeInTheDocument();
  expect(screen.getByLabelText("Name")).toHaveValue("");
});

test("preserves a failed message and provides an email fallback", async () => {
  send.mockRejectedValue(new Error("Delivery error"));
  render(<Form />);
  fireEvent.submit(fillForm());
  const fallback = await screen.findByRole("link", { name: "email me directly" });
  expect(screen.getByRole("alert")).toContainElement(fallback);
  expect(screen.getByLabelText("Message...")).toHaveValue("Hello!");
  expect(screen.getByRole("button", { name: "Submit" })).toBeEnabled();
});
