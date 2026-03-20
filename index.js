const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const bodyParser = require('body-parser')
const multer  = require('multer')
// const paypal = require('paypal-rest-sdk');
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const bcrypt = require('bcrypt');
require('dotenv').config()
const cloudinary = require('cloudinary').v2;
const port = process.env.PORT || 5000;
const jwt = require("jsonwebtoken");
const CryptoJS = require('crypto-js');
const crypto = require('crypto');
// const Order = require('./model/Order')
const fs = require("fs");
// const streamifier = require("streamifier");
const PDFDocument = require("pdfkit");
// const PaymentDistribution = require("./model/PaymentDistribution");
// const Receipt = require("./model/Receipt");
// const House = require("./model/House");


const path= require('path')
const app = express();

app.use((req, res, next) => {
  req.setTimeout(600000); // 10 minutes
  res.setTimeout(600000);
  next();
});
app.use(cors())
const corsOptions = {
  origin: "*",
  credentials: true, //access-control-allow-credentials:true
  optionSuccessStatus: 200,
};
//app.use(logger);
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(bodyParser.json())

app.use("/CustomerHouse_carta", express.static("CustomerHouse_carta"));
app.use("/HouseImage",express.static("HouseImage"));
app.use("/Images", express.static("Images"));
app.use("/Tenant_Id", express.static("Tenant_Id"));
app.use("/CustomerHouse_carta", express.static("CustomerHouse_carta"));
// app.use("/HouseImage", express.static("HouseImage"));
app.use("/receipts", express.static(path.join(__dirname, "receipts")));


const {

  TELEBIRR_APP_ID,
  TELEBIRR_APP_KEY,
  TELEBIRR_SHORT_CODE,
  TELEBIRR_PUBLIC_KEY,
  TELEBIRR_BASE_URL,
  WEBHOOK_SECRET
} = process.env;

/* ---------- Utility: RSA encrypt with public key ---------- */
function rsaEncryptWithPublicKey(publicKeyPem, plainText) {
  // publicKeyPem: string with PEM public key
  const buffer = Buffer.from(plainText, 'utf8');
  // TeleBirr may require different padding (PKCS1 or OAEP). Adjust accordingly.
  const encrypted = crypto.publicEncrypt(
    {
      key: publicKeyPem,
      padding: crypto.constants.RSA_PKCS1_PADDING
    },
    buffer
  );
  return encrypted.toString('base64');
}

const JWT_SECRET =
  "hvdvay6ert72839289()aiyg8t87qt72393293883uhefiuh78ttq3ifi78272jbkj?[]]pou89ywe";

// mongoose.connect('mongodb://127.0.0.1:27017/Delala')
// mongoose.connect(process.env.MONGO_URL , { useNewUrlParser: true, useUnifiedTopology: true })

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err))

 //const multer = require("multer");
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
/*****************************************************
 *   ==== UPLOADING MEASELES FILE ====
 *****************************************************/

// const MeaslesM = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null,"./Measeles");
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now();
//     cb(null, uniqueSuffix + file.originalname);
//   },
// });

// require("./model/Measeles");

// const MeaselesMondel = mongoose.model("Measeles" )
// const MeaslesStor = multer({ storage: MeaslesM });

// app.post("/MeaslesFile", MeaslesStor.array("file", 4), async (req, res) => {
//   console.log(req.file);
//   const startDate = req.body.startDate;
//   const latitude = req.body.latitude;
//   const longitude = req.body.longitude;
//   // const CurrLocationJs = req.body.CurrLocationJs;
//   // const visible = req.body.visible;
//   const Sex = req.body.Sex;
//   const Age = req.body.Age;
//   const HNumber = req.body.HNumber;
//   const PWoreda = req.body.PWoreda;
//   // const pTWoreda = req.body.pTWoreda;
//   const PSubCity = req.body.PSubCity;
//   const PRegion = req.body.PRegion;
//   // const WRegion = req.body.WRegion;
//   const pBDate = req.body.pBDate;
//   const pname = req.body.pname;
//   const visit = req.body.visit;
//   const SName = req.body.SName;
//   const Eschool = req.body.Eschool;
//   const Hfacility = req.body.Hfacility;
//   // const visite = req.body.visite;
//   const PType = req.body.PType;
//   const Weight = req.body.Weight;
//   const Hight = req.body.Hight;
//   const BMI = req.body.BMI;
//   const MUAC = req.body.MUAC;
//   const PPhone = req.body.PPhone;
//   const HRegion = req.body.HRegion;
//   const HTRegion = req.body.HTRegion;
//   const HSubCity = req.body.HSubCity;
//   const THSubCity = req.body.THSubCity
//   const HWoreda = req.body.HWoreda;
//   const HFTworeda = req.body.HFTworeda;
//   const HFName = req.body.HFName;
//   const HFTName = req.body.HFTName;
//   const NotifiedDate = req.body.NotifiedDate;
//   const OnsetDate = req.body.OnsetDate;
//   const Orash = req.body.Orash;
//   const MNumber = req.body.MNumber;
//   const Vdate = req.body.Vdate;
//   const Aepidemics = req.body.Aepidemics;
//   const visited = req.body.visited;
//   const Treatment = req.body.Treatment;
//   const TTreatment = req.body.TTreatment;
//   const visiblee = req.body.visiblee;
//   const SamColl = req.body.SamColl;
//   const Dspeciemen = req.body.Dspeciemen;
//   const DspeciemenS = req.body.DspeciemenS;
//   const Tspecimen = req.body.Tspecimen;
//   const TTspecimen = req.body.TTspecimen;
//   const sample = req.body.sample;
//   const TypeC = req.body.TypeC;
//   const Labresults = req.body.Labresults;
//   const SMeasles = req.body.SMeasles;
//   const Nmeasles = req.body.Nmeasles;
//   // const TNmeasles = req.body.TNmeasles;
//   // const visibleIso = req.body.visibleIso;
//   const Isolated = req.body.Isolated;
//   // const visibles = req.body.visibles;
//   const vitaminA = req.body.vitaminA;
//   const visiting = req.body.visiting;
//   const Complication = req.body.Complication;
//   const AdmitedHF = req.body.AdmitedHF;
//   const Tcomplications = req.body.Tcomplications;
//   const TTcomplications = req.body.TTcomplications;
//   const Pfactors = req.body.Pfactors;
//   const WPfactors = req.body.WPfactors;
//   const DateSR = req.body.DateSR;
//   const FCName = req.body.FCName;
//   const Phone = req.body.Phone;
//   const PNeonat = req.body.PNeonat;
//   const Outcome = req.body.Outcome;
//   const email = req.body.email;
//   const EPIWeek = req.body.EPIWeek;
//   const MeaselesfileName = req.file.filename;
//   try {
//     await MeaselesMondel.create({startDate:startDate,latitude:latitude,longitude:longitude,Sex:Sex,Age:Age,HNumber:HNumber,PWoreda:PWoreda,PSubCity:PSubCity,PRegion:PRegion,pname:pname,visit:visit,SName:SName,Eschool:Eschool,Hfacility:Hfacility,PType:PType,Weight:Weight,Hight:Hight,BMI:BMI,MUAC:MUAC,PPhone:PPhone,HRegion:HRegion,HTRegion:HTRegion,HSubCity:HSubCity,THSubCity:THSubCity,HWoreda:HWoreda,HFTworeda:HFTworeda,HFName:HFName,HFTName:HFTName,NotifiedDate:NotifiedDate,OnsetDate:OnsetDate,Orash:Orash,MNumber:MNumber,Vdate:Vdate,Aepidemics:Aepidemics,visited:visited,Treatment:Treatment,TTreatment:TTreatment,visiblee:visiblee,SamColl:SamColl,Dspeciemen:Dspeciemen,DspeciemenS:DspeciemenS,Tspecimen:Tspecimen,TTspecimen:TTspecimen,sample:sample,TypeC:TypeC,Labresults:Labresults,SMeasles:SMeasles,Nmeasles:Nmeasles,Isolated:Isolated,vitaminA:vitaminA,visiting:visiting,Complication:Complication,AdmitedHF:AdmitedHF,Tcomplications:Tcomplications,TTcomplications:TTcomplications,Pfactors:Pfactors,WPfactors:WPfactors,DateSR:DateSR,FCName:FCName,Phone:Phone,PNeonat:PNeonat,Outcome:Outcome,email:email,EPIWeek:EPIWeek, pdf:MeaselesfileName });
//     res.send({ status: "ok" });
//   } catch (error) {
//     res.json({ status: error });
//   }
// });

// app.get("/Gete-Measel", async (req, res) => {
//   try {
//     MeaselesMondel.find({}).then((data) => {
//       res.send({ status: "ok", data: data });
//     });
//   } catch (error) {}
// });



   
 
// //multer-----------Customer information with official map-------------------------------------------------
// //const multer = require("multer");

const MeaslesM = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./Measeles");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

require("./model/Measeles");

const MeaselesMondel = mongoose.model("Measeles" )
const MeaslesStor = multer({ storage: MeaslesM });

app.post(
  "/MeaslesFile",
  MeaslesStor.array("files", 4),
  async (req, res) => {
    
    try {
      console.log("BODY:", req.body);
      console.log("FILES:", req.files);

      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          status: "error",
          message: "No files uploaded",
        });
      }

      const fileNames = req.files.map(file => file.filename);

      await MeaselesMondel.create({

          startDate :req.body.startDate,
          latitude :req.body.latitude,
          longitude :req.body.longitude,
          Sex :req.body.Sex,
          Age :req.body.Age,
          HNumber :req.body.HNumber,
          PWoreda :req.body.PWoreda,
          //  pTWoreda :req.body.pTWoreda,
          PSubCity :req.body.PSubCity,
          PRegion :req.body.PRegion,
          //  WRegion :req.body.WRegion,
          pBDate :req.body.pBDate,
          pname :req.body.pname,
          visit :req.body.visit,
          SName :req.body.SName,
          Eschool :req.body.Eschool,
          Hfacility :req.body.Hfacility,
          //  visite :req.body.visite,
          PType :req.body.PType,
          Weight :req.body.Weight,
          Hight :req.body.Hight,
          BMI :req.body.BMI,
          MUAC :req.body.MUAC,
          PPhone :req.body.PPhone,
          HRegion :req.body.HRegion,
          HTRegion :req.body.HTRegion,
          HSubCity :req.body.HSubCity,
          THSubCity :req.body.THSubCity,
          HWoreda :req.body.HWoreda,
          HFTworeda :req.body.HFTworeda,
          HFName :req.body.HFName,
          HFTName :req.body.HFTName,
          NotifiedDate :req.body.NotifiedDate,
          OnsetDate :req.body.OnsetDate,
          Orash :req.body.Orash,
          MNumber :req.body.MNumber,
          Vdate :req.body.Vdate,
          Aepidemics :req.body.Aepidemics,
          visited :req.body.visited,
          Treatment :req.body.Treatment,
          TTreatment :req.body.TTreatment,
          visiblee :req.body.visiblee,
          SamColl :req.body.SamColl,
          Dspeciemen :req.body.Dspeciemen,
          DspeciemenS :req.body.DspeciemenS,
          Tspecimen :req.body.Tspecimen,
          TTspecimen :req.body.TTspecimen,
          sample :req.body.sample,
          TypeC :req.body.TypeC,
          Labresults :req.body.Labresults,
          SMeasles :req.body.SMeasles,
          Nmeasles :req.body.Nmeasles,
          //  TNmeasles :req.body.TNmeasles,
          //  visibleIso :req.body.visibleIso,
          Isolated :req.body.Isolated,
          //  visibles :req.body.visibles,
          vitaminA :req.body.vitaminA,
          visiting :req.body.visiting,
          Complication :req.body.Complication,
          AdmitedHF :req.body.AdmitedHF,
          Tcomplications :req.body.Tcomplications,
          TTcomplications :req.body.TTcomplications,
          Pfactors :req.body.Pfactors,
          WPfactors :req.body.WPfactors,
          DateSR :req.body.DateSR,
          FCName :req.body.FCName,
          Phone :req.body.Phone,
          PNeonat :req.body.PNeonat,
          Outcome :req.body.Outcome,
          email :req.body.email,
          EPIWeek :req.body.EPIWeek,

        // ✅ Store multiple images safely
        files: fileNames,
      });

      res.status(200).json({
        status: "ok",
        message: "Uploaded successfully",
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({
        status: "error",
        message: "Internal server error",
        details: error.message,
      });
    }
  //   res.send({ status: "ok" });
  // } catch (error) {
  //   res.json({ status: error });
  // }
  }
);



  // GLOBAL ERROR HANDLING (must be last)
app.use((err, req, res, next) => {
  console.error("SERVER ERROR:", err);

  res.status(500).json({
    status: "error",
    message: "Internal server error. Please try again later.",
    details: err.message,
  });
});



//const PORT = process.env.PORT;
app.listen(5000, () => {
  // console.log("Cloudinary:", cloudinary.config());

    console.log("server is runing")
})