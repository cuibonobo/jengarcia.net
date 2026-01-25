# Dev Container Setup

This project includes a dev container configuration for development on systems that don't support direct Node.js installation (like atomic Fedora/Bluefin).

## Usage

### VS Code
1. Install the "Dev Containers" extension
2. Open this folder in VS Code
3. Click "Reopen in Container" when prompted (or use Command Palette: "Dev Containers: Reopen in Container")
4. The container will build and install dependencies automatically

### Command Line (with Docker/Podman)

If using Podman (recommended for Fedora):

```bash
# Build the container
podman run -it --rm \
  -v "$(pwd):/workspace:Z" \
  -w /workspace \
  -p 8080:8080 \
  mcr.microsoft.com/devcontainers/javascript-node:22 \
  bash

# Inside the container, install dependencies
npm install

# Run development server
npm run dev

# Access at http://localhost:8080
```

## Available Commands

Once inside the container:

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run clean` - Clean build artifacts
