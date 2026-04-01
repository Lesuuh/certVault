"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { brand } from "@/lib/brand";
import { isLoggedIn, login } from "@/lib/auth/client-auth";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoggedIn()) {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    await new Promise((resolve) => setTimeout(resolve, 400));
    const session = login(email, password);

    if (!session) {
      setError("Invalid credentials. Try admin@example.com or staff@example.com.");
      setLoading(false);
      return;
    }

    router.replace("/dashboard");
  };

  return (
    <main
      className="win2k-desktop"
      style={{
        minHeight: "100vh",
        background: "#008080",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: '"Tahoma", "MS Sans Serif", Arial, sans-serif',
        fontSize: "11px",
      }}
    >
      {/* Dialog window */}
      <div
        style={{
          width: "420px",
          background: "#d4d0c8",
          border: "2px solid",
          borderColor: "#ffffff #808080 #808080 #ffffff",
          boxShadow: "2px 2px 8px rgba(0,0,0,0.5)",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            background: "linear-gradient(to right, #0a246a, #a6b8e8)",
            padding: "3px 4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            userSelect: "none",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {/* Tiny key icon */}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="6" cy="6" r="3.5" stroke="#FFD700" strokeWidth="1.5" fill="none"/>
              <line x1="8.5" y1="8.5" x2="13" y2="13" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="11" y1="12" x2="11" y2="14" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="13" y1="12" x2="13" y2="14" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span style={{ color: "#ffffff", fontWeight: "bold", fontSize: "11px", fontFamily: "Tahoma, Arial, sans-serif" }}>
              {brand.product.name} — Staff Sign In
            </span>
          </div>
          {/* Window control buttons */}
          <div style={{ display: "flex", gap: "2px" }}>
            {["_", "□", "✕"].map((char, i) => (
              <button
                key={i}
                aria-hidden
                style={{
                  width: "16px",
                  height: "14px",
                  background: "#d4d0c8",
                  border: "1px solid",
                  borderColor: "#ffffff #808080 #808080 #ffffff",
                  fontSize: "9px",
                  lineHeight: 1,
                  cursor: "default",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#000000",
                  fontFamily: "Marlett, Wingdings, Arial",
                  padding: 0,
                }}
              >
                {char}
              </button>
            ))}
          </div>
        </div>

        {/* Menu bar */}
        <div
          style={{
            background: "#d4d0c8",
            borderBottom: "1px solid #808080",
            padding: "2px 4px",
            display: "flex",
            gap: "2px",
          }}
        >
          {["&File", "&Help"].map((item) => (
            <button
              key={item}
              aria-hidden
              style={{
                background: "transparent",
                border: "none",
                padding: "2px 6px",
                fontSize: "11px",
                fontFamily: "Tahoma, Arial, sans-serif",
                cursor: "default",
                color: "#000000",
              }}
            >
              {item.replace("&", "")}
            </button>
          ))}
        </div>

        {/* Content area */}
        <div style={{ padding: "16px" }}>
          {/* Banner / info area */}
          <div
            style={{
              border: "1px solid",
              borderColor: "#808080 #ffffff #ffffff #808080",
              background: "#ffffff",
              padding: "10px 12px",
              marginBottom: "12px",
              display: "flex",
              gap: "12px",
              alignItems: "flex-start",
            }}
          >
            {/* Shield icon */}
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{flexShrink: 0, marginTop: "2px"}}>
              <path d="M16 2L4 7v9c0 7 5.4 13.5 12 15 6.6-1.5 12-8 12-15V7L16 2z" fill="#0a246a" stroke="#000080" strokeWidth="1"/>
              <path d="M16 6L7 10v6c0 5 3.8 9.5 9 10.7C21.2 25.5 25 21 25 16v-6L16 6z" fill="#ffffff"/>
              <text x="16" y="20" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0a246a" fontFamily="Tahoma">CV</text>
            </svg>
            <div>
              <p style={{ fontWeight: "bold", fontSize: "11px", color: "#000080", marginBottom: "2px" }}>
                {brand.company.legalName}
              </p>
              <p style={{ color: "#000000", fontSize: "11px", marginBottom: "2px" }}>
                {brand.product.name} &middot; Internal Access Portal
              </p>
              <p style={{ color: "#666666", fontSize: "10px" }}>
                {brand.company.division}
              </p>
            </div>
          </div>

          {/* Separator */}
          <div
            style={{
              height: "2px",
              background: "linear-gradient(to right, #808080, #d4d0c8)",
              marginBottom: "12px",
              borderTop: "1px solid #ffffff",
            }}
          />

          {/* Form panel */}
          <div
            style={{
              border: "1px solid",
              borderColor: "#808080 #ffffff #ffffff #808080",
              background: "#d4d0c8",
              padding: "10px 12px",
              marginBottom: "10px",
            }}
          >
            <p
              style={{
                fontSize: "11px",
                color: "#000000",
                marginBottom: "10px",
                fontFamily: "Tahoma, Arial, sans-serif",
              }}
            >
              Authorized employees only. Enter your credentials below.
            </p>

            <form onSubmit={handleSubmit}>
              {/* Email field */}
              <div style={{ marginBottom: "8px" }}>
                <label
                  htmlFor="win2k-email"
                  style={{
                    display: "block",
                    fontSize: "11px",
                    marginBottom: "2px",
                    fontFamily: "Tahoma, Arial, sans-serif",
                    color: "#000000",
                  }}
                >
                  &amp;Email address:
                </label>
                <input
                  id="win2k-email"
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@organization.gov"
                  style={{
                    width: "100%",
                    padding: "2px 4px",
                    border: "2px solid",
                    borderColor: "#808080 #ffffff #ffffff #808080",
                    background: "#ffffff",
                    fontFamily: "Tahoma, Arial, sans-serif",
                    fontSize: "11px",
                    outline: "none",
                    boxSizing: "border-box",
                    color: "#000000",
                  }}
                />
              </div>

              {/* Password field */}
              <div style={{ marginBottom: "10px" }}>
                <label
                  htmlFor="win2k-password"
                  style={{
                    display: "block",
                    fontSize: "11px",
                    marginBottom: "2px",
                    fontFamily: "Tahoma, Arial, sans-serif",
                    color: "#000000",
                  }}
                >
                  &amp;Password:
                </label>
                <input
                  id="win2k-password"
                  required
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  style={{
                    width: "100%",
                    padding: "2px 4px",
                    border: "2px solid",
                    borderColor: "#808080 #ffffff #ffffff #808080",
                    background: "#ffffff",
                    fontFamily: "Tahoma, Arial, sans-serif",
                    fontSize: "11px",
                    outline: "none",
                    boxSizing: "border-box",
                    color: "#000000",
                  }}
                />
              </div>

              {/* Error box */}
              {error ? (
                <div
                  style={{
                    background: "#ffffe1",
                    border: "1px solid #808080",
                    padding: "4px 8px",
                    marginBottom: "8px",
                    fontSize: "11px",
                    color: "#cc0000",
                    display: "flex",
                    gap: "6px",
                    alignItems: "flex-start",
                  }}
                >
                  <span style={{ fontWeight: "bold", flexShrink: 0 }}>!</span>
                  {error}
                </div>
              ) : null}

              {/* Buttons row */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "6px",
                  marginTop: "4px",
                }}
              >
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    minWidth: "75px",
                    padding: "3px 10px",
                    background: "#d4d0c8",
                    border: "2px solid",
                    borderColor: "#ffffff #808080 #808080 #ffffff",
                    fontFamily: "Tahoma, Arial, sans-serif",
                    fontSize: "11px",
                    cursor: loading ? "wait" : "default",
                    color: "#000000",
                    outline: "none",
                  }}
                >
                  {loading ? "Please wait..." : "OK"}
                </button>
                <Link
                  href="/"
                  style={{
                    minWidth: "75px",
                    padding: "3px 10px",
                    background: "#d4d0c8",
                    border: "2px solid",
                    borderColor: "#ffffff #808080 #808080 #ffffff",
                    fontFamily: "Tahoma, Arial, sans-serif",
                    fontSize: "11px",
                    cursor: "default",
                    color: "#000000",
                    textDecoration: "none",
                    display: "inline-block",
                    textAlign: "center",
                    boxSizing: "border-box",
                  }}
                >
                  Cancel
                </Link>
              </div>
            </form>
          </div>

          {/* Demo accounts hint */}
          <div
            style={{
              border: "1px solid",
              borderColor: "#808080 #ffffff #ffffff #808080",
              background: "#ffffff",
              padding: "6px 10px",
            }}
          >
            <p
              style={{
                fontSize: "11px",
                fontWeight: "bold",
                color: "#000080",
                marginBottom: "3px",
                fontFamily: "Tahoma, Arial, sans-serif",
              }}
            >
              Demo Accounts
            </p>
            <p
              style={{
                fontSize: "11px",
                fontFamily: '"Courier New", Courier, monospace',
                color: "#000000",
                marginBottom: "1px",
              }}
            >
              admin@example.com &nbsp;&bull;&nbsp; admin123
            </p>
            <p
              style={{
                fontSize: "11px",
                fontFamily: '"Courier New", Courier, monospace',
                color: "#000000",
              }}
            >
              staff@example.com &nbsp;&bull;&nbsp; staff123
            </p>
          </div>
        </div>

        {/* Status bar */}
        <div
          style={{
            background: "#d4d0c8",
            borderTop: "1px solid #808080",
            padding: "2px 6px",
            display: "flex",
            gap: "4px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              flex: 1,
              border: "1px solid",
              borderColor: "#808080 #ffffff #ffffff #808080",
              padding: "1px 4px",
              fontSize: "10px",
              fontFamily: "Tahoma, Arial, sans-serif",
              color: "#000000",
            }}
          >
            {loading ? "Authenticating..." : "Ready"}
          </div>
          <div
            style={{
              border: "1px solid",
              borderColor: "#808080 #ffffff #ffffff #808080",
              padding: "1px 4px",
              fontSize: "10px",
              fontFamily: "Tahoma, Arial, sans-serif",
              color: "#000000",
              whiteSpace: "nowrap",
            }}
          >
            Secure
          </div>
        </div>
      </div>
    </main>
  );
}
