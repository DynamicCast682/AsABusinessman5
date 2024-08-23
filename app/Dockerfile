# Use the official Node.js image as the base image
FROM node

# Set the working directory inside the container
WORKDIR /app

# Copy the package.json and package-lock.json files to the working directory
COPY package*.json ./

# Install project dependencies
RUN npm install
RUN npm i -g serve

# Copy the entire project directory to the working directory
COPY . .

# Build the project using Vite
RUN npm run build

# Set the command to run the project in the 'dist' directory
CMD ["npm", "run", "preview"]
# CMD ["serve", "-s", "dist", "-l", "5173"]
# CMD ["node", "dist/index.js"]