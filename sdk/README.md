# User CRUD SDK (Inside App Folder)

✅ No axios  
✅ No http  
✅ Uses fetch  
✅ Zero dependencies  

## Usage

```js
const { UserSDK } = require("./app/sdk");

const sdk = new UserSDK("http://localhost:3000");

sdk.getAllUsers().then(console.log);
