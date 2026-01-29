const path = require('path');
const express = require('express');
const multer = require('multer');

const app = express();
const PORT = 5002;
const fs = require('fs');

if(!fs.existsSync('./uploads')){
    fs.mkdirSync('./uploads');
}


// const upload = multer({dest: 'uploads/'});
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if(file.mimetype === 'image/png' || file.mimetype === 'image/jpeg')
            return cb(null, 'uploads/');
        cb(new Error("Only PNG and JPEG files are allowed"));
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({storage: storage, limits: {fileSize: 5 * 1024 * 1024}}); // 5Mb


app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));
app.use(express.urlencoded({extended: false}));

app.get("/", (req, res) => {
    return res.render("homepage");
});

const uploadManyFiles = upload.fields([{name: 'profileImage', maxCount: 1}, {name: 'coverImage', maxCount: 1}]);

app.post("/upload", uploadManyFiles, (req, res) => {
    console.log(req.body);
    console.log(req.files);
    return res.redirect('/');
})

app.listen(PORT, () => {
    console.log(`Server Started at PORT:${PORT}`);
})