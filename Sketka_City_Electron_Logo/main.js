const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const win=new BrowserWindow({icon:require('path').join(__dirname,'icon.ico'),width:1280,height:800,autoHideMenuBar:true,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});win.maximize();win.loadFile('index.html');});
app.on('window-all-closed',()=>app.quit());
