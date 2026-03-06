# Step 1: Use Node.js image
FROM node:18

# Step 2: Set app working directory
WORKDIR /app

# Step 3: Copy package.json & package-lock.json
COPY package*.json ./

# Step 4: Install node modules
RUN npm install

# Step 5: Copy the rest of your code
COPY . .

# Step 6: Expose the port (ex: 8000)
EXPOSE 8000

# Step 7: Start your backend
CMD ["node", "server.js"]
