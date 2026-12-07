---
title: "PixelGig: two interfaces, one static website"
description: "How the graphical portfolio and PixelShell share content without sharing their interface."
date: 2026-12-07
kind: article
tags: ["Astro", "architecture", "privacy"]
---
PixelGig is structured as a static Astro website. The graphical portfolio is designed for familiar browsing, while PixelShell has its own full-screen layout, stylesheet and keyboard interactions.

## Shared data, separate interfaces

Project records are shared, so a corrected name or project URL can be reflected in both experiences. The terminal is a browser simulation; commands cannot run on the hosting server or the visitor's operating system.

## Why static hosting?

Prebuilt HTML can be served without a mandatory application server or database. The portfolio uses Cloudflare Pages and aims to remain within its free tier. The domain registration is a separate cost.

## Next steps

Maintain accurate project metadata, improve accessibility and test both interfaces on desktop and mobile. No project status should be inferred from the existence of a GitHub repository alone.