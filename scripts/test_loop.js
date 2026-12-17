console.log("Loaded File");
for (let outer = 1; outer <= 15; outer++){
    console.log(outer.toString());
    document.writeln("<br>Row: " + outer.toString() + "<br>");

    for (let inner = 1; inner <= 20; inner++){
            console.log(inner.toString());
            document.writeln("Column: " + inner.toString() + ".jpg &nbsp;");
    }
}