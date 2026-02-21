# ========================================
# STAGE 1: BUILD STAGE
# ========================================
# Purpose: Compile the Go application into an executable binary
# This stage contains all build tools and dependencies but will be discarded in the final image


# FROM - Base Image Selection
# Concept: Every Docker container starts from a base image (like a template)
# Syntax: FROM <image>:<version> AS <stage-name>
# Our needs: We need Go compiler and tools to build our application
FROM golang:1.22-alpine AS builder 
# - golang:1.22-alpine = Official Go image version 1.22 on Alpine Linux
# - alpine = Minimal Linux distro (~5MB vs ~100MB for ubuntu)
# - AS builder = Names this build stage "builder" for multi-stage builds


# ENV - Environment Variables
# Concept: Sets environment variables that persist for all subsequent commands
# Syntax: ENV <KEY>=<VALUE> <KEY>=<VALUE>
# Our needs: Configure how Go compiler builds our binary
ENV CGO_ENABLED=0 GOOS=linux GOARCH=amd64
# - CGO_ENABLED=0 = Disable C bindings, create pure Go binary (smaller, portable)
# - GOOS=linux = Target operating system is Linux (not Windows/Mac)
# - GOARCH=amd64 = Target 64-bit architecture (most servers use this)
# Why? Creates a static binary that runs anywhere without dependencies


# WORKDIR - Set Working Directory
# Concept: Sets the current directory inside container for all following commands
# Syntax: WORKDIR /path/to/directory
# Our needs: Organize our build files in a dedicated folder
WORKDIR /build
# - Creates /build directory if it doesn't exist
# - All subsequent COPY, RUN commands execute from here
# - Like doing "cd /build" in terminal


# COPY - Copy Files (Dependencies First)
# Concept: Copies files from your computer into the container
# Syntax: COPY <source> <destination>
# Our needs: Copy Go dependency files before source code for Docker layer caching
COPY go.mod go.sum ./
# - go.mod = Defines project dependencies (like package.json in Node.js)
# - go.sum = Checksum file ensuring dependency integrity
# - ./ = Current directory in container (/build)
# Why separate? If dependencies don't change, Docker reuses cached layer (faster builds)


# RUN - Execute Command (Download Dependencies)
# Concept: Executes any shell command during image build
# Syntax: RUN <command>
# Our needs: Download all Go packages specified in go.mod
RUN go mod download 
# - Downloads and caches all dependencies
# - Like "npm install" in Node.js or "pip install" in Python
# - Runs at build time, not when container starts


# COPY - Copy All Source Code
# Concept: Copy remaining application files
# Syntax: COPY <source> <destination>
# Our needs: Copy all Go source code to compile
COPY . .
# - First dot (.) = Everything in backend-go/ folder on your computer
# - Second dot (.) = Current directory in container (/build)
# - Copies all .go files, subdirectories, etc.
# - Files in .dockerignore are excluded


# RUN - Execute Command (Build Application)
# Concept: Compile Go source code into executable binary
# Syntax: RUN go build -o <output-path> <source-path>
# Our needs: Create the final executable that runs our web server
RUN go build -o /app .
# - go build = Compile Go code
# - -o /app = Output binary to /app file (absolute path)
# - . = Build from current directory (/build)
# - Uses ENV variables set earlier (CGO_ENABLED, GOOS, GOARCH)
# Result: Creates executable binary file at /app


# ========================================
# STAGE 2: RUNTIME STAGE (FINAL IMAGE)
# ========================================
# Purpose: Create minimal production image with ONLY the compiled binary
# This is what actually gets deployed - no source code, no Go compiler


# FROM - Start New Stage with Minimal Image
# Concept: Begin fresh stage, previous stage (builder) will be discarded
# Syntax: FROM <image>:<version> AS <stage-name>
# Our needs: Tiny base image to run our binary, keeping final image small
FROM alpine:3.21 AS final 
# - alpine:3.21 = Minimal Linux distribution, only ~7.5MB
# - 3.21 = Specific version (not "latest") for reproducible builds
# - AS final = Names this stage "final"
# - Multi-stage benefit: Final image won't include Go compiler (~300MB saved!)


# RUN - Install SSL Certificates
# Concept: Execute command to install system packages
# Syntax: RUN apk <package-manager-command>
# Our needs: Enable HTTPS connections if our app makes external API calls
RUN apk --no-cache add ca-certificates
# - apk = Alpine's package manager (like apt or yum)
# - --no-cache = Don't save package index (saves ~1MB)
# - ca-certificates = SSL/TLS certificates for secure HTTPS
# Why? Without these, HTTPS requests to external APIs will fail


# WORKDIR - Set Working Directory
# Concept: Set where commands execute and where we'll place our app
# Syntax: WORKDIR /path
# Our needs: Set a predictable location for operations
WORKDIR /root/
# - /root/ = Root user's home directory
# - Any relative paths in subsequent commands use this as base


# COPY --from - Copy Binary from Builder Stage
# Concept: Copy files from previous build stage (not from your computer)
# Syntax: COPY --from=<stage> <source> <destination>
# Our needs: Get ONLY the compiled binary, leave everything else behind
COPY --from=builder /app /bin/app
# - --from=builder = Copy from the "builder" stage (not host computer)
# - /app = Source: the binary we created in build stage
# - /bin/app = Destination: standard Linux location for executables
# Result: Only the 5-20MB binary is in final image, not 300MB+ of build tools


# EXPOSE - Document Port
# Concept: Declares which port the application listens on (documentation only)
# Syntax: EXPOSE <port>
# Our needs: Document that our Go web server uses port 8000
EXPOSE 8000
# - Does NOT actually publish the port (docker-compose.yml does that)
# - Acts as documentation for developers
# - Best practice to match the port your Go server listens on


# CMD - Default Startup Command
# Concept: Defines what runs when container starts
# Syntax: CMD ["executable", "arg1", "arg2"]
# Our needs: Run our compiled Go binary to start the web server
CMD ["/bin/app"]
# - JSON array format (exec form) - preferred over shell form
# - /bin/app = Absolute path to our binary
# - This command runs when you do "docker run" or "docker-compose up"
# - Only ONE CMD per Dockerfile (if multiple, last one wins)