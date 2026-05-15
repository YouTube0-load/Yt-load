const express = require('express');

const { exec } = require('child_process');

const app = express();

app.use(express.static('public'));

app.get('/download', (req, res) => {

    const videoURL = req.query.url;

    if (!videoURL) {

        return res.send('Paste YouTube URL');
    }

    exec(
    `yt-dlp -f 18 -g "${videoURL}"`,

    (error, stdout, stderr) => {

        if (error) {

            console.log(stderr);

            return res.send('Video Fetch Error');
        }

        const directURL =
        stdout.trim().split('\\n')[0];

        if (!directURL) {

            return res.send('Video URL Not Found');
        }

        res.redirect(directURL);
    });
});

app.listen(3000, () => {

    console.log(
    'Server running on http://localhost:3000'
    );
});