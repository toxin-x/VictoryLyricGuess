songsdiv = document.getElementById("songs")

function song(name, verses) {
    console.log(name)
    const Pdiv = document.createElement("div")
    const title = document.createElement("h2")
    const titleText = document.createTextNode(name)

    title.append(titleText)
    Pdiv.append(title)
    const songdiv = document.getElementById("songs").insertBefore(Pdiv, null)

    for (const [key, value] of Object.entries(verses)) {
        
        formatted = `
            <div id="${value}" class="indent">
                <h3>${key}</h3>
                <br>
                <div>
                    <audio controls>
                        <source src="sound\\${value}.mp3" type="audio/mpeg">
                        Your browser does not support the audio element.
                    </audio>
                    <div>
                        <div class="textrow">
                            <textarea id="${value}_1" name="${value}_1">

                    </textarea>
                        </div>
                        <div class="textrow">
                            <textarea id="${value}_2" name="${value}_2">

                    </textarea>
                        </div>
                        <div class="textrow">
                            <textarea id="${value}_3" name="${value}_3">

                    </textarea>
                        </div>
                    </div>
                </div>
            </div>
        `
        console.log(formatted)
        songdiv.innerHTML += formatted
    }

}


song(
    "Chaos Magic",
    {
        "Chorus": "cm_c",
        "Verse 1": "cm_v1",
        "Verse 2": "cm_v2",
        "Verse 3": "cm_v3"
    }
)

song(
    "Fire Away",
    {
        "Pre-Chorus": "fa_pc",
        "Chorus": "fa_c",
        "Verse 1": "fa_v1",
        "Verse 2": "fa_v2"
    }
)

song(
    "Hugo 2",
    {"Chorus": "h2_c"}
)

song(
    "Revolution",
    {"Chorus": "rev_c"}
)
