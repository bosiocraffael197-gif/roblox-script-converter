// Listen for file selection to update UI text
document.getElementById('fileInput').addEventListener('change', function() {
    if (this.files.length > 0) {
        document.getElementById('uploadText').innerText = "Selected: " + this.files[0].name;
    }
});

function convertRobloxFile() {
    const fileInput = document.getElementById('fileInput');
    const outputScript = document.getElementById('outputScript');
    
    if (fileInput.files.length === 0) {
        alert("Please select a valid Roblox XML (.rbxmx) file first!");
        return;
    }
    
    const file = fileInput.files[0];
    const reader = new FileReader();
    
    reader.onload = function(event) {
        const fileContent = event.target.result;
        let generatedLuau = `-- Generated via GitHub Pages Converter\n-- Target File: ${file.name}\n\n`;
        
        // Basic parser utilizing Regular Expressions to extract standard Instance types
        const itemRegex = /<Item class="([^"]+)" textclass="[^"]*">\s*<Properties>[\s\S]*?<string name="Name">([^<]+)<\/string>/g;
        let match;
        let itemsProcessed = 0;
        
        while ((match = itemRegex.exec(fileContent)) !== null) {
            const className = match[1];
            const instanceName = match[2].replace(/[^a-zA-Z0-9]/g, "_"); // Sanitize variable names
            
            generatedLuau += `local ${instanceName} = Instance.new("${className}")\n`;
            generatedLuau += `${instanceName}.Name = "${match[2]}"\n\n`;
            itemsProcessed++;
        }
        
        if (itemsProcessed === 0) {
            generatedLuau += "-- Warning: No standard XML layout parts detected.\n";
            generatedLuau += "-- Ensure you are exporting using a text format (.rbxmx) rather than binary (.rbxm).";
        }
        
        outputScript.value = generatedLuau;
    };
    
    reader.readAsText(file);
}
