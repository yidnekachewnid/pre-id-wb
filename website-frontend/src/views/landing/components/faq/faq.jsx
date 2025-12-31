import React from "react";
import { useMediaQuery } from "react-responsive";
import QuestionMark from "../../../../assets/question-mark.svg";
import { Fragment, useState } from "react";
import {
    Accordion,
    AccordionHeader,
    AccordionBody,
} from "@material-tailwind/react";
import i18next from "i18next";

import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getFaq } from "../../../../redux/selectors";

const faydaInfo = [
    {
        question: {
            en: "What is the Ethiopian “Fayda” Digital ID?",
            sid: "What is the Ethiopian “Fayda” Digital ID?",
            afar: "What is the Ethiopian “Fayda” Digital ID?",
            am: "ፋይዳ ዲጂታል መታወቂያ ምንድን ነው?",
            tgr: "ፋይዳ ዲጂታል መታወቂያ ምንድን ነው?",
            or: "ID dijiitaalaa Faayidaa jechuun maali?",
        },
        answer: {
            en: "Fayda Digital ID is a foundational ID that enables individuals to prove their identity and offers service providers a trusted real-time digital authentication.",
            sid: "Fayda Digital ID is a foundational ID that enables individuals to prove their identity and offers service providers a trusted real-time digital authentication.",
            afar: "ፋይዳ ዲጂታል መታወቂያ ግለሰቦች ማንነታቸውን እንዲያረጋግጡ የሚያስችል እና ለአገልግሎት አቅራቢዎች ታማኝ ዲጂታል ማረጋገጫ በዚያው ቅጽበት የሚሰጥ መታወቂያ ስርዓት ነው ። ",
            tgr: "ፋይዳ ዲጂታል መታወቂያ ግለሰቦች ማንነታቸውን እንዲያረጋግጡ የሚያስችል እና ለአገልግሎት አቅራቢዎች ታማኝ ዲጂታል ማረጋገጫ በዚያው ቅጽበት የሚሰጥ መታወቂያ ስርዓት ነው ። ",
            or: "ID Dijitaalaa Faayidaa sirna adda baasuu namoonni dhuunfaa eenyummaa isaanii akka mirkaneessan kan taasisu yoo ta’u, tajaajila kennitootaaf mirkaneessa dijitaalaa battalaa fi amanamaa ta’e kan kennudha.",
        },
    },
    {
        question: {
            en: "Who is eligible for Fayda ID?",
            am: "ለፋይዳ ዲጂታል መታወቂያ ብቁ የሆነው ማነው?",
            sid: "ለፋይዳ ዲጂታል መታወቂያ ብቁ የሆነው ማነው?",
            afar: "ለፋይዳ ዲጂታል መታወቂያ ብቁ የሆነው ማነው?",
            am: "ለፋይዳ ዲጂታል መታወቂያ ብቁ የሆነው ማነው?",
            tgr: "ለፋይዳ ዲጂታል መታወቂያ ብቁ የሆነው ማነው?",
            or: "Eenyuutu ID dijitaalaa Faayidaa argachuuf ulaagaa guutuu qaba? ",
        },
        answer: {
            en: "All residents of Ethiopia are eligible for the Digital ID. In the “ID Proclamation” a resident is legally defined as: a natural person living in Ethiopia, with or without a proof of Ethiopian citizenship, a foreign resident living or working in the territory of Ethiopia in accordance with the country’s law",
            sid: "All residents of Ethiopia are eligible for the Digital ID. In the “ID Proclamation” a resident is legally defined as: a natural person living in Ethiopia, with or without a proof of Ethiopian citizenship, a foreign resident living or working in the territory of Ethiopia in accordance with the country’s law",
            afar: "All residents of Ethiopia are eligible for the Digital ID. In the “ID Proclamation” a resident is legally defined as: a natural person living in Ethiopia, with or without a proof of Ethiopian citizenship, a foreign resident living or working in the territory of Ethiopia in accordance with the country’s law",
            am: "ኢትዮጵያ ውስጥ የሚገኝ ህጋዊ ነዋሪ በሙሉ ለፋይዳ ዲጂታል መታወቂያ ብቁ ነው። በ ረቂቅ አዋጁ ነዋሪ የሚገለፀው በህጋዊ መልኩ ኢትዮጵያ ውስጥ የሚኖር ፣ ኢትዮጵያዊ ዜግነት ያለው ወይም የሌለው የተፈጥሮ ሰው እንዲሁም በሀገሪቱ ህግ መሰረት በኢትዮጵያ ውስጥ የሚኖር ወይም የሚሰራ የውጭ ሀገር ዜጋ ነው።",
            tgr: "ኢትዮጵያ ውስጥ የሚገኝ ህጋዊ ነዋሪ በሙሉ ለፋይዳ ዲጂታል መታወቂያ ብቁ ነው። በ ረቂቅ አዋጁ ነዋሪ የሚገለፀው በህጋዊ መልኩ ኢትዮጵያ ውስጥ የሚኖር ፣ ኢትዮጵያዊ ዜግነት ያለው ወይም የሌለው የተፈጥሮ ሰው እንዲሁም በሀገሪቱ ህግ መሰረት በኢትዮጵያ ውስጥ የሚኖር ወይም የሚሰራ የውጭ ሀገር ዜጋ ነው።",
            or: "Jiraataan seera qabeessa Itoophiyaa kamiyyuu ID Dijitaalaa Faayidaa argachuuf ulaagaa guutuu qaba. Wixineen labsii kun lammii biyya alaa jechuun nama seeraan Itiyoophiyaa keessa jiraatu, lammummaa Itoophiyaa qabu, akkasumas lammii biyya alaa akkaataa seera biyyattiitiin Itiyoophiyaa keessa jiraatu ykn hojjatu ta’uu ibseera.",
        },
    },
    {
        question: {
            en: "What kind of data is collected during Fayda registration?",
            sid: "What kind of data is collected during Fayda registration?",
            afar: "What kind of data is collected during Fayda registration?",
            am: "በፋይዳ ምዝገባ ወቅት ምን ዓይነት መረጃ ነው የሚሰበሰበው ?",
            tgr: "በፋይዳ ምዝገባ ወቅት ምን ዓይነት መረጃ ነው የሚሰበሰበው ?",
            or: "Yeroo galmee Faydaa irratti, odeeffannoo akkamii walitti qabama?",
        },
        answer: {
            en: "Only select demographic data and biometric information is collected, solely for the purpose of uniquely identifying the individual. For demographic data; Full name, Date of Birth, Gender, Nationality, and Current Address are collected. For biometric data; fingerprint, iris, and face photograph are collected for absolute identification measures. Other fields such as Phone Number and email address are optionally used to deliver the unique FIN (Fayda Identification Number) for the registrant.",
            sid: "Only select demographic data and biometric information is collected, solely for the purpose of uniquely identifying the individual. For demographic data; Full name, Date of Birth, Gender, Nationality, and Current Address are collected. For biometric data; fingerprint, iris, and face photograph are collected for absolute identification measures. Other fields such as Phone Number and email address are optionally used to deliver the unique FIN (Fayda Identification Number) for the registrant.",
            afar: "Only select demographic data and biometric information is collected, solely for the purpose of uniquely identifying the individual. For demographic data; Full name, Date of Birth, Gender, Nationality, and Current Address are collected. For biometric data; fingerprint, iris, and face photograph are collected for absolute identification measures. Other fields such as Phone Number and email address are optionally used to deliver the unique FIN (Fayda Identification Number) for the registrant.",
            am: "በፋይዳ ምዝገባ ወቅት የሚሰበሰበው መረጃ የግለሰቡን ብቻ በተለየ መልኩ ለመለየት ብቻ የሚውል የሕዝብና መረጃ (demographic data) እና የባዮሜትሪክ መረጃ (biometric information) ነው። የሕዝብና መረጃ ውስጥ እንደ ሙሉ ስም፣ የተወለደበት ቀን፣ ፆታ፣ ዜግነት፣ የአሁኑ መኖሪያ አድራሻ ሲሆን የባዮሜትሪክ መረጃ ውስጥ ደግሞ የእጅ አሻራ (fingerprints), የዓይን ኮረና (iris) እና የፊት ፎቶግራፍ (face photograph) አንድን ሰው በስትክክል ለመለየት አስፈላጊ ናቸው። ሌሎች መረጃዎች እንደ ስልክ ቁጥር እና ኢሜይል ድራሻ የመሳሰሉት አማራጭ ናቸው። እነሱም የሚያገለግሉት ለምዝገባ የተደረገለት ሰው የፋይዳ ማንነት ቁጥር FIN (Fayda Identification Number)ለማድረስ ነው።",
            tgr: "በፋይዳ ምዝገባ ወቅት የሚሰበሰበው መረጃ የግለሰቡን ብቻ በተለየ መልኩ ለመለየት ብቻ የሚውል የሕዝብና መረጃ (demographic data) እና የባዮሜትሪክ መረጃ (biometric information) ነው። የሕዝብና መረጃ ውስጥ እንደ ሙሉ ስም፣ የተወለደበት ቀን፣ ፆታ፣ ዜግነት፣ የአሁኑ መኖሪያ አድራሻ ሲሆን የባዮሜትሪክ መረጃ ውስጥ ደግሞ የእጅ አሻራ (fingerprints), የዓይን ኮረና (iris) እና የፊት ፎቶግራፍ (face photograph) አንድን ሰው በስትክክል ለመለየት አስፈላጊ ናቸው። ሌሎች መረጃዎች እንደ ስልክ ቁጥር እና ኢሜይል ድራሻ የመሳሰሉት አማራጭ ናቸው። እነሱም የሚያገለግሉት ለምዝገባ የተደረገለት ሰው የፋይዳ ማንነት ቁጥር FIN (Fayda Identification Number)ለማድረስ ነው።",
            or: "Odeeffannoon yeroo galmee faayidaa walitti qabamu daataa dimogiraafii fi odeeffannoo baayoomeetirii kan ta’ee fi nama dhuunfaa addatti adda baasuu qofaaf kan ooludha. Odeeffannoon dimogiraafii maqaa guutuu, guyyaa dhalootaa, saala, lammummaa fi teessoo mana jireenyaa ammaa kan of keessatti hammate yoo ta’u, odeeffannoon baayoomeetirii ammoo ashaaraa qubaa, iriisii ​​fi suuraa fuula kan of keessatti hammate yoo ta’u, kunis nama tokko sirritti adda baasuuf barbaachisaadha. Odeeffannoon biroo kan akka lakkoofsa bilbilaa fi teessoo imeelii filannoodha. Lakkoofsi bilbilaa fi teessoo imeelii nama galmaa'ee Lakkoofsa Faydaa (FIN) erguuf kan ooludha.",
        },
    },
    {
        question: {
            en: "Is Fayda mandatory ?",
            sid: "Is Fayda mandatory ?",
            afar: "Is Fayda mandatory ?",
            am: "ለፋይዳ ዲጂታል መታወቂያ መመዝገብ ግዴታ ነዉ?",
            tgr: "ለፋይዳ ዲጂታል መታወቂያ መመዝገብ ግዴታ ነዉ?",
            or: "Faaydiaaf galmaa’uun dirqamaa?",
        },
        answer: {
            en: "The Ethiopian Digital Identification Proclamation No. 1284/2023 under article 7 declares that digital ID registration is conducted subject to the consent of the resident by affirming that a resident has the right to register for digital ID. Hence, NIDP as an entity managing digital identification systems cannot make registration for Fayda ID mandatory. Therefore , Fayda ID registration in principle is not mandatory. However, the proclamation under the article 15 (1) provides that regulatory entities can make Fayda mandatory. Regulators of other sectors that want to use Fayda as an enabler of their digital system or have been impacted by identity fraud have passed regulatory decisions to make Fayda mandatory.",
            sid: "The Ethiopian Digital Identification Proclamation No. 1284/2023 under article 7 declares that digital ID registration is conducted subject to the consent of the resident by affirming that a resident has the right to register for digital ID. Hence, NIDP as an entity managing digital identification systems cannot make registration for Fayda ID mandatory. Therefore , Fayda ID registration in principle is not mandatory. However, the proclamation under the article 15 (1) provides that regulatory entities can make Fayda mandatory. Regulators of other sectors that want to use Fayda as an enabler of their digital system or have been impacted by identity fraud have passed regulatory decisions to make Fayda mandatory.",
            afar: "The Ethiopian Digital Identification Proclamation No. 1284/2023 under article 7 declares that digital ID registration is conducted subject to the consent of the resident by affirming that a resident has the right to register for digital ID. Hence, NIDP as an entity managing digital identification systems cannot make registration for Fayda ID mandatory. Therefore , Fayda ID registration in principle is not mandatory. However, the proclamation under the article 15 (1) provides that regulatory entities can make Fayda mandatory. Regulators of other sectors that want to use Fayda as an enabler of their digital system or have been impacted by identity fraud have passed regulatory decisions to make Fayda mandatory.",
            am: "የኢትዮጵያ ዲጂታል መታወቂያ አዋጅ ቁጥር 1284/2023 አንቀፅ 7 ነዋሪዎች በዲጂታል መታወቂያ የመመዝገብ መብት እንዳላቸው ይደነግጋል፤ ይህም በዲጂታል መታወቂያ መመዝገብ መብት እንደሆነ ያሳያል። ስለሆነም የዲጂታል መታወቂያ ስርዓት የሚያስተዳደረው ብሔራዊ መታወቂያ ፕሮግራም የፋይዳ መታወቂያ ምዝገባን ግዴታ ማድረግ አይችልም። ነገር ግን በአዋጁ አንቀፅ 15 (1) ተቆጣጣሪ አካላት ፋይዳን አስገዳጅ ማድረግ እንደሚችሉ ይደነግጋል። የፋይዳ ዲጂታል መታወቂያ ስርዓት ለአሰራራቸው የሚኖረውን ጠቀሜታ ከግምት በማስገባት፣ እንዲሁም ማንነት ማጭበርበርን ለመከላከል ተቋማት ፋይዳን አስገዳጅ እንዲሆን ማድረግ ይችላሉ።",
            tgr: "የኢትዮጵያ ዲጂታል መታወቂያ አዋጅ ቁጥር 1284/2023 አንቀፅ 7 ነዋሪዎች በዲጂታል መታወቂያ የመመዝገብ መብት እንዳላቸው ይደነግጋል፤ ይህም በዲጂታል መታወቂያ መመዝገብ መብት እንደሆነ ያሳያል። ስለሆነም የዲጂታል መታወቂያ ስርዓት የሚያስተዳደረው ብሔራዊ መታወቂያ ፕሮግራም የፋይዳ መታወቂያ ምዝገባን ግዴታ ማድረግ አይችልም። ነገር ግን በአዋጁ አንቀፅ 15 (1) ተቆጣጣሪ አካላት ፋይዳን አስገዳጅ ማድረግ እንደሚችሉ ይደነግጋል። የፋይዳ ዲጂታል መታወቂያ ስርዓት ለአሰራራቸው የሚኖረውን ጠቀሜታ ከግምት በማስገባት፣ እንዲሁም ማንነት ማጭበርበርን ለመከላከል ተቋማት ፋይዳን አስገዳጅ እንዲሆን ማድረግ ይችላሉ።",
            or: "Waraqaa Eenyummaa Dijitaalaa Faayidaaf galmaa’uun mirga nama dhuunfaarratti kan hundaa’eedha. Garuu qaamoleen tajaajila kennan galmeessa Waraqaa Eenyummaa Dijitaalaa kenna tajaajilaatiif akka haaldureetti gaafachuu akka danda’an labsichi nituma.",
        },
    },
    {
        question: {
            en: "How to register for Fayda Digital ID?",
            sid: "How to register for Fayda Digital ID?",
            afar: "How to register for Fayda Digital ID?",
            am: "ለፋይዳ ዲጂታል መታወቂያ እንዴት መመዝገብ ይችላሉ?",
            tgr: "ለፋይዳ ዲጂታል መታወቂያ እንዴት መመዝገብ ይችላሉ?",
            or: "Akkamittan Waraqaa Eenyummaa Dijitaalaa Faayidaaf galmaa’uu danda’a?",
        },
        answer: {
            en: "You may register directly at any of the Addis Ababa sub-city Civil Registration and Residency Service Agency branch offices, district service branches, or other designated registration centers such as Ethio-Telecom, the Revenue Bureau, the Document Verification and Registration Agency, and selected banks. For additional convenience, you can locate registration sites by visiting our website at id.gov.et/locations or using the National ID Locator mini-app on the Telebirr SuperApp to find the nearest registration centers nationwide.",
            sid: "You may register directly at any of the Addis Ababa sub-city Civil Registration and Residency Service Agency branch offices, district service branches, or other designated registration centers such as Ethio-Telecom, the Revenue Bureau, the Document Verification and Registration Agency, and selected banks. For additional convenience, you can locate registration sites by visiting our website at id.gov.et/locations or using the National ID Locator mini-app on the Telebirr SuperApp to find the nearest registration centers nationwide.",
            afar: "You may register directly at any of the Addis Ababa sub-city Civil Registration and Residency Service Agency branch offices, district service branches, or other designated registration centers such as Ethio-Telecom, the Revenue Bureau, the Document Verification and Registration Agency, and selected banks. For additional convenience, you can locate registration sites by visiting our website at id.gov.et/locations or using the National ID Locator mini-app on the Telebirr SuperApp to find the nearest registration centers nationwide.",
            am: "እባክዎን በአቅራቢያዎ በሚገኙ የአዲስ አበባ ከተማ ክፍለ ከተማ  የሲቪል ምዝገባ እና የነዋሪነት አገልግሎት ኤጀንሲ ቅርንጫፍ ጽ/ቤቶች ፡  የወረዳ አገልግሎት መስጫ ቅርንጫፎች ላይ እና ሌሎች  እንደ ኢትዮ-ቴሌኮም ፡ ገቢዎች ቢሮ ፣ ሰነዶች ማረጋገጫ እና ምዝገባ ኤጀንሲ እና የተመረጡ ባንኮች ያሉ የምዝገባ ጣቢያዎችን በመጎብኘት በቀጥታ ሄደው ይመዝገቡ።  ለበለጠ በድረገፃችን id.gov.et/locations  ወይም በቴሌብር ሱፐርአፕ ላይ በሚገኘው National ID Locator ሚኒአፕ በመግባት በአገር አቅፍ ደረጃ በአቅራቢያዎ የሚገኙ የምዝገባ ጣቢያዎችን በማየት መመዝገብ ይችላሉ።",
            tgr: "እባክዎን በአቅራቢያዎ በሚገኙ የአዲስ አበባ ከተማ ክፍለ ከተማ  የሲቪል ምዝገባ እና የነዋሪነት አገልግሎት ኤጀንሲ ቅርንጫፍ ጽ/ቤቶች ፡  የወረዳ አገልግሎት መስጫ ቅርንጫፎች ላይ እና ሌሎች  እንደ ኢትዮ-ቴሌኮም ፡ ገቢዎች ቢሮ ፣ ሰነዶች ማረጋገጫ እና ምዝገባ ኤጀንሲ እና የተመረጡ ባንኮች ያሉ የምዝገባ ጣቢያዎችን በመጎብኘት በቀጥታ ሄደው ይመዝገቡ።  ለበለጠ በድረገፃችን id.gov.et/locations  ወይም በቴሌብር ሱፐርአፕ ላይ በሚገኘው National ID Locator ሚኒአፕ በመግባት በአገር አቅፍ ደረጃ በአቅራቢያዎ የሚገኙ የምዝገባ ጣቢያዎችን በማየት መመዝገብ ይችላሉ።",
            or: "Waajjiraalee Damee Ejensii Galmeessa Siiviliifi Tajaajila Jiraattummaa Kutaa Magaalaa Finfinnee, Dameelee Kenna Tajaajila Aanaafi Itiyoo Telekoomii, Biiroowwan Galii, Ejensii Mirkaneessaafi Galmeessa Sanadootaafi baankota filatamanitti argamuudhaan galmaa’uun ni danda’ama. Odeeffannoo dabalataaf marsariitii keenya  id.gov.et/locations galuudhaan buufataalee galmeessaa sadarkaa biyyaalessaa naannawa keessanitti argamanitti galmaa’uu dandeessu. Qalbeeffadhaa: Yeroo tokkoo ol galmaa'uun isin hinbarbaachisu",
        },
    },
    {
        question: {
            en: "How much does it cost to get a Digital ID?",
            sid: "How much does it cost to get a Digital ID?",
            afar: "How much does it cost to get a Digital ID?",
            am: "የፋይዳ ዲጂታል መታወቂያን ለማግኘት ምን ያህል ያስከፍላል?",
            tgr: "የፋይዳ ዲጂታል መታወቂያን ለማግኘት ምን ያህል ያስከፍላል?",
            or: "Waraqaa Eenyummaa dijitaalaa faayidaa argachuuf hangam nama kaffalchiisa?",
        },
        answer: {
            en: "Fayda Digital ID registration is free. According to the Ethiopian Digital ID Proclamation, if you have been registered, you  will successfully receive your “Fayda Identification Number (Fayda ID)  which will be sent to you via SMS. Then you are a “FaydaID holder”. However, if you want a printed card credential, then payment has to be made directly or through part of a program or service provider you are subscribed to.",
            sid: "Fayda Digital ID registration is free. According to the Ethiopian Digital ID Proclamation, if you have been registered, you  will successfully receive your “Fayda Identification Number (Fayda ID)  which will be sent to you via SMS. Then you are a “FaydaID holder”. However, if you want a printed card credential, then payment has to be made directly or through part of a program or service provider you are subscribed to.",
            afar: "Fayda Digital ID registration is free. According to the Ethiopian Digital ID Proclamation, if you have been registered, you  will successfully receive your “Fayda Identification Number (Fayda ID)  which will be sent to you via SMS. Then you are a “FaydaID holder”. However, if you want a printed card credential, then payment has to be made directly or through part of a program or service provider you are subscribed to.",
            am: "የፋይዳ ዲጂታል መታወቂያ ምዝገባ ከክፍያ ነጻ ነው። በኢትዮጵያ ዲጂታል መታወቂያ አዋጅ መሰረት ተመዝግበው በተሳካ ሁኔታ ፋይዳ መታወቂያ ቁጥር በስልክዎ ከደረሰዎት በኃላ የዲጂታል መታወቂያ ባለቤት ይሆናሉ። ነገር ግን የታተመ ካርድ ከፈለጉ፣ ክፍያ በቀጥታ ወይም በተዘዋዋሪ በተመዘገቡበት ፕሮግራም ወይም አገልግሎት አቅራቢ በኩል ክፍያ መፈፀም ይኖርብዎታል። ",
            tgr: "የፋይዳ ዲጂታል መታወቂያ ምዝገባ ከክፍያ ነጻ ነው። በኢትዮጵያ ዲጂታል መታወቂያ አዋጅ መሰረት ተመዝግበው በተሳካ ሁኔታ ፋይዳ መታወቂያ ቁጥር በስልክዎ ከደረሰዎት በኃላ የዲጂታል መታወቂያ ባለቤት ይሆናሉ። ነገር ግን የታተመ ካርድ ከፈለጉ፣ ክፍያ በቀጥታ ወይም በተዘዋዋሪ በተመዘገቡበት ፕሮግራም ወይም አገልግሎት አቅራቢ በኩል ክፍያ መፈፀም ይኖርብዎታል። ",
            or: "Galmeen Waraqaa Eenyummaa dijitaalaa kaffaltiirraa bilasa. Bu’uura Labsii Waraqaa Eenyummaa Dijitaalaatiin galmooftanii erga “Lakkoofsi Waraqaa Eenyummaa Faayidaa” karaa bilbila keessanii isin qaqqabee booda “Abbaa Waraqaa Eenyummaa Dijitaalaa” taatu jechuudha. Garuu yoo kaardii maxxanfame barbaaddan karaa dhaabbilee waltaatota Waraqaa Eenyummaa Dijitaalaa Biyyaalessaa, Itiyoo Poostiifi Itiyoo Telekoom kaffaltii raawwachuun argachuu dandeessu. Ragaa bal’aa argachuuf bilbila tolaa Itiyoo Poosti “8536” ykn sarara bilbilaa Itiyoo Telekoom “994” irratti bibilaa maaloo.",
        },
    },
    {
        question: {
            en: "How long does it take to register for Fayda  ID ??",
            sid: "How long does it take to register for Fayda  ID ??",
            afar: "How long does it take to register for Fayda  ID ??",
            am: "የፋይዳ ዲጂታል መታወቂያ ለመመዝገብ ምን ያህል ደቂቃ ይፈጃል?",
            tgr: "የፋይዳ ዲጂታል መታወቂያ ለመመዝገብ ምን ያህል ደቂቃ ይፈጃል?",
            or: "ID Digital Faayidaa galmeessuuf daqiiqaa meeqa fudhata?",
        },
        answer: {
            en: "Registration for Fayda  ID takes an average of 5-10 minutes as long as all requirements are properly presented at the time of registration.",
            sid: "Registration for Fayda  ID takes an average of 5-10 minutes as long as all requirements are properly presented at the time of registration.",
            afar: "Registration for Fayda  ID takes an average of 5-10 minutes as long as all requirements are properly presented at the time of registration.",
            am: "የፋይዳ ዲጂታል መታወቂያ ምዝገባ በአማካኝ ከ5 እስከ 10 ደቂቃ ይፈጃል።",
            tgr: "የፋይዳ ዲጂታል መታወቂያ ምዝገባ በአማካኝ ከ5 እስከ 10 ደቂቃ ይፈጃል።",
            or: "Faayidaa Digital ID galmeessuun giddu galeessaan daqiiqaa 5 hanga 10 fudhata.",
        },
    },
    {
        question: {
            en: "How does Fayda digital ID regulate data sharing and ensure data protection?",
            am: "ፋይዳ ዲጂታል መታወቂያ እንዴት የመረጃ መጋራትን እና የግል መረጃ ጥበቃን ይቆጣጠራል?",
            tgr: "ፋይዳ ዲጂታል መታወቂያ እንዴት የመረጃ መጋራትን እና የግል መረጃ ጥበቃን ይቆጣጠራል?",
            or: "Eenyumeessan Faayidaa Dijitaalaa akkamitti waliin qooddafiinsa ragaa fi Eefumsa ragaa dhuunfaa too’ata?",
            sid: "How does Fayda digital ID regulate data sharing and ensure data protection?",
            afar: "How does Fayda digital ID regulate data sharing and ensure data protection?",
        },
        answer: {
            en: "Personal data sharing is regulated under the Ethiopian Digital Identification Proclamation 1284/2023. As such, the resident's data is shared subject to the consent of the registrant. Exceptionally data will be shared subject to court order and to authorities authorized by law. Ethiopia adopted a comprehensive data protection proclamation no 1321/2024 with the aim of providing robust protection to personal data. As per this proclamation NIDP is required to comply with the principles of purpose limitation, data minimization and data integrity among others. Personal data shared with NIDP are processed only for the purpose of digital ID issuance and authentication service up on the consent of the data subject. NIDP ensures that only those data that are required to identify a person uniquely. NIDP ensures data protection and security is secured by implementing administrative and technical measures through training, developing policies, and technology choices.",
            sid: "Personal data sharing is regulated under the Ethiopian Digital Identification Proclamation 1284/2023. As such, the resident's data is shared subject to the consent of the registrant. Exceptionally data will be shared subject to court order and to authorities authorized by law. Ethiopia adopted a comprehensive data protection proclamation no 1321/2024 with the aim of providing robust protection to personal data. As per this proclamation NIDP is required to comply with the principles of purpose limitation, data minimization and data integrity among others. Personal data shared with NIDP are processed only for the purpose of digital ID issuance and authentication service up on the consent of the data subject. NIDP ensures that only those data that are required to identify a person uniquely. NIDP ensures data protection and security is secured by implementing administrative and technical measures through training, developing policies, and technology choices.",
            afar: "Personal data sharing is regulated under the Ethiopian Digital Identification Proclamation 1284/2023. As such, the resident's data is shared subject to the consent of the registrant. Exceptionally data will be shared subject to court order and to authorities authorized by law. Ethiopia adopted a comprehensive data protection proclamation no 1321/2024 with the aim of providing robust protection to personal data. As per this proclamation NIDP is required to comply with the principles of purpose limitation, data minimization and data integrity among others. Personal data shared with NIDP are processed only for the purpose of digital ID issuance and authentication service up on the consent of the data subject. NIDP ensures that only those data that are required to identify a person uniquely. NIDP ensures data protection and security is secured by implementing administrative and technical measures through training, developing policies, and technology choices.",
            am: "የግል መረጃ ማጋራት በኢትዮጵያ ዲጂታል መታወቂያ አዋጅ 1284/2015 ላይ የተመሰረተ  ነው። በዚህም መሠረት የተመዝጋቢው መረጃ የሚጋራዉ በተመዝጋቢው ፈቃድ ነዉ። በልዩ ሁኔታ የግል መረጃ በፍርድ ቤት ትዕዛዝ እና በህግ ለተፈቀደላቸዉ ተቋማት ብቻ ይጋራል፡፡ ኢትዮጵያ ለግል መረጃ ጥብቅ ጥበቃ ለማድረግ  የግል መረጃ ጥበቃ አዋጅ 1321/2016 አጽድቃለች፡፡ በዚህ አዋጅ መሠረት ብሔራዊ መታወቂያ ፕሮግራም የግል መረጃን ለተሰበሰበት አላማ ብቻ ማዋል፣ የተመጠነ መረጃ መሰብሰብ፣ እና የመረጃ ደህንነት የመጠበቅ መርሆዎችን ማክበር ይጠበቅበታል። የብሔራዊ መታወቂያ ፕሮግራም ጋር የተጋራው የግል መረጃ የሚቀናበረው ለዲጂታል መታወቂያ አገልግሎት አሰጣጥ እና የማረጋገጥ አገልግሎት ዓላማ ብቻ ነው። ብሔራዊ መታወቂያ ፕሮግራም አንድን ሰው በልዩ ሁኔታ ለመለየት የሚያስፈልጉትን መረጃዎች ብቻ ያሰበስባል። በተጨማሪም ፕሮግራሙ አስተዳደራዊ እና ቴክኒክ እርምጃዎችን በስልጠና፣ በፖሊሲዎች እና በቴክኖሎጂ ምርጫዎች በመተግበር የመረጃ ጥበቃ እና ደህንነትን ያረጋግጣል።",
            tgr: "የግል መረጃ ማጋራት በኢትዮጵያ ዲጂታል መታወቂያ አዋጅ 1284/2015 ላይ የተመሰረተ  ነው። በዚህም መሠረት የተመዝጋቢው መረጃ የሚጋራዉ በተመዝጋቢው ፈቃድ ነዉ። በልዩ ሁኔታ የግል መረጃ በፍርድ ቤት ትዕዛዝ እና በህግ ለተፈቀደላቸዉ ተቋማት ብቻ ይጋራል፡፡ ኢትዮጵያ ለግል መረጃ ጥብቅ ጥበቃ ለማድረግ  የግል መረጃ ጥበቃ አዋጅ 1321/2016 አጽድቃለች፡፡ በዚህ አዋጅ መሠረት ብሔራዊ መታወቂያ ፕሮግራም የግል መረጃን ለተሰበሰበት አላማ ብቻ ማዋል፣ የተመጠነ መረጃ መሰብሰብ፣ እና የመረጃ ደህንነት የመጠበቅ መርሆዎችን ማክበር ይጠበቅበታል። የብሔራዊ መታወቂያ ፕሮግራም ጋር የተጋራው የግል መረጃ የሚቀናበረው ለዲጂታል መታወቂያ አገልግሎት አሰጣጥ እና የማረጋገጥ አገልግሎት ዓላማ ብቻ ነው። ብሔራዊ መታወቂያ ፕሮግራም አንድን ሰው በልዩ ሁኔታ ለመለየት የሚያስፈልጉትን መረጃዎች ብቻ ያሰበስባል። በተጨማሪም ፕሮግራሙ አስተዳደራዊ እና ቴክኒክ እርምጃዎችን በስልጠና፣ በፖሊሲዎች እና በቴክኖሎጂ ምርጫዎች በመተግበር የመረጃ ጥበቃ እና ደህንነትን ያረጋግጣል።",
            or: "Waliin qooddafiinsi Ragaa labsii Eenyummeessa dijitaal Biyyoolessaa Itoophiyaa Lakk. 1284/2015 irratti kan hundaa’ee dha. Bu'uuruma kahaan ragaan nama galmaa’ee kan waliin qooddamu eeyyama abbaa galmaa’eetinii dha. Ragaan dhuunfaa haale addaatiin ajaja mana murtinii fi seeraan dhaabbilee eeyyamamaaf qofaan waliin qooddafoma. Itoophiyaa ragaa dhuunfaafiif eeguma cimaa godhuuff faasisuuf labsii eegumsa ragaa dhuunfaa Lakk.1321/2016 mirkeneesitee jirti. Bu'uuruma Labsii kanaatiin sagantaan eeyummeessaa biyyoolessaa qajeelfoowwan ragaa dhuunfaa kaayyo sassabbameetiif qofa oolchuu, ragaa murtaae sassaabuu fi nageenyummaa ragaa eeguu kabejuutu irraa eeggama. Kagaan dhuunfaa sagantaa eenyummeessaa biyyoolessaa waliin kan qooddefamu kaayoon isaa kenniinsa tejaajile eenyummeessaa dijitaalaa fi tajaajila mirkaneessuu qofaafi. sagantaan eenyummeessaa biyyoolessaa nama tokko haale adde ta'een addan baasuuf ragaalee barbaachisan qofa sassaaba. Dabaletaanis sagantichi tarkaanfiilee bulehiinsaa fi feekenikaa leenjiidhaan, Imaammattootaa fi filelnoowwan teeknooloojii hojii irra oolchuun nageenyummaa fi eegumsaa ragaa ni mirkaneessa.",
        },
    },
];

function Icon({ id, open }) {
    return (
        <svg
            xmlns='http://www.w3.org/2000/svg'
            className={`${
                id === open ? "rotate-180" : ""
            } h-5 w-5 transition-transform `}
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth={2}
        >
            <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M19 9l-7 7-7-7'
            />
        </svg>
    );
}

const Faq = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [open, setOpen] = useState(-1);
    const handleOpen = (value) => {
        setOpen(open === value ? 0 : value);
    };

    const customAnimation = {
        mount: { scale: 1 },
        unmount: { scale: 0.9 },
    };

    const isDesktopOrLaptop = useMediaQuery({
        query: "(min-width: 1224px)",
    });

    //   const handleChange = () => {
    //     const [panel, setExpanded] = useState(1);
    //     setExpanded(panel);
    //   };
    return (
        <>
            {faydaInfo ? (
                <div className='flex items-center justify-center w-full bg-cover bg-MetallicBlue/90  '>
                    <div className='w-full h-full pt-6 pb-5 text-white bg-MetallicBlue/90 md:py-24 md:px-20'>
                        <div className='flex flex-col w-full h-full b md:flex-row'>
                            {isDesktopOrLaptop ? (
                                <>
                                    <div className='flex h-full'>
                                        <div className='md:w-[35%] md:mx-5 mx-4 flex flex-col items-center md:justify-center  h-full mb-10 md:mb-0 '>
                                            <div className='flex items-center justify-center w-full gap-0 pb-0 mb-5 '>
                                                <img
                                                    src={QuestionMark}
                                                    className='h-10 '
                                                    alt='fireSpot'
                                                />
                                                <div className='flex text-base '>
                                                    <h1 className='px-2 text-xl font-extrabold text-white md:text-4xl'>
                                                        {t("faq")}
                                                    </h1>
                                                </div>
                                            </div>

                                            <div className=''>
                                                <p className='px-3 font-medium text-center text-white text-md md:text-justify md:text-xl'>
                                                    {t("faq-text")}{" "}
                                                </p>
                                            </div>

                                            <div className='w-full px-16 md:px-3'>
                                                <button
                                                    className='text-white/80  w-full  md:mt-5 self-center shadow-md  text-xl font-semibold scale-90 h-11 btnnid rounded-md md:scale-100 hover:bg-[#083247]'
                                                    onClick={() =>
                                                        navigate("/faq")
                                                    }
                                                >
                                                    {t("faq-questions")}
                                                </button>
                                            </div>
                                        </div>

                                        <div className='w-[75%] mx-0  pt-[2%]   justify-center flex items-center '>
                                            <Fragment>
                                                <div className='grid h-full grid-cols-2 gap-4 pt-5 m-2 align-middle '>
                                                    <div className='flex flex-col gap-2'>
                                                        {faydaInfo
                                                            .slice(0, 4)
                                                            .map(
                                                                (
                                                                    listItem,
                                                                    key
                                                                ) => (
                                                                    <div className='px-5 text-black bg-white rounded-xl'>
                                                                        <Accordion
                                                                            icon={
                                                                                <Icon
                                                                                    id={
                                                                                        key
                                                                                    }
                                                                                    open={
                                                                                        open
                                                                                    }
                                                                                />
                                                                            }
                                                                            className=''
                                                                            open={
                                                                                open ===
                                                                                key
                                                                            }
                                                                            animate={
                                                                                customAnimation
                                                                            }
                                                                        >
                                                                            <AccordionHeader
                                                                                className='py-2.5'
                                                                                onClick={() =>
                                                                                    handleOpen(
                                                                                        key
                                                                                    )
                                                                                }
                                                                                onMouseEnter={() =>
                                                                                    handleOpen(
                                                                                        key
                                                                                    )
                                                                                }
                                                                                onMouseLeave={() =>
                                                                                    handleOpen(
                                                                                        -1
                                                                                    )
                                                                                }
                                                                            >
                                                                                <div className='w-full text-lg leading-tight '>
                                                                                    {i18next.language ===
                                                                                        "en" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .en}
                                                                                    {i18next.language ===
                                                                                        "amh" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .am}
                                                                                    {i18next.language ===
                                                                                        "or" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .or}
                                                                                    {i18next.language ===
                                                                                        "tgr" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .tgr}
                                                                                    {i18next.language ===
                                                                                        "sid" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .sid}{" "}
                                                                                    {i18next.language ===
                                                                                        "afar" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .afar}
                                                                                    {i18next.language ===
                                                                                        "so" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .en}
                                                                                </div>
                                                                            </AccordionHeader>

                                                                            <AccordionBody>
                                                                                <div className='flex gap-4 text-sm leading-tight text-left text-black '>
                                                                                    <p className='mr-8 text-justify '>
                                                                                        {i18next.language ===
                                                                                            "en" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .en}
                                                                                        {i18next.language ===
                                                                                            "amh" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .am}
                                                                                        {i18next.language ===
                                                                                            "or" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .or}{" "}
                                                                                        {i18next.language ===
                                                                                            "tgr" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .tgr}
                                                                                        {i18next.language ===
                                                                                            "sid" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .sid}{" "}
                                                                                        {i18next.language ===
                                                                                            "afar" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .afar}
                                                                                        {i18next.language ===
                                                                                            "so" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .en}
                                                                                    </p>
                                                                                </div>
                                                                            </AccordionBody>
                                                                        </Accordion>
                                                                    </div>
                                                                )
                                                            )}
                                                    </div>

                                                    <div className='flex flex-col gap-2'>
                                                        {faydaInfo
                                                            .slice(4, 8)
                                                            .map(
                                                                (
                                                                    listItem,
                                                                    key
                                                                ) => (
                                                                    <div className='px-5 text-black bg-white rounded-xl '>
                                                                        <Accordion
                                                                            icon={
                                                                                <Icon
                                                                                    id={
                                                                                        key +
                                                                                        4
                                                                                    }
                                                                                    open={
                                                                                        open
                                                                                    }
                                                                                />
                                                                            }
                                                                            className=''
                                                                            open={
                                                                                open ===
                                                                                key +
                                                                                    4
                                                                            }
                                                                            animate={
                                                                                customAnimation
                                                                            }
                                                                        >
                                                                            <AccordionHeader
                                                                                className='py-2.5  text-lg leading-tight'
                                                                                onClick={() =>
                                                                                    handleOpen(
                                                                                        key +
                                                                                            4
                                                                                    )
                                                                                }
                                                                                onMouseEnter={() =>
                                                                                    handleOpen(
                                                                                        key +
                                                                                            4
                                                                                    )
                                                                                }
                                                                                onMouseLeave={() =>
                                                                                    handleOpen(
                                                                                        -1
                                                                                    )
                                                                                }
                                                                            >
                                                                                <div className='w-full text-lg leading-tight '>
                                                                                    {i18next.language ===
                                                                                        "en" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .en}
                                                                                    {i18next.language ===
                                                                                        "so" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .en}
                                                                                    {i18next.language ===
                                                                                        "amh" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .am}
                                                                                    {i18next.language ===
                                                                                        "or" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .or}
                                                                                    {i18next.language ===
                                                                                        "tgr" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .tgr}
                                                                                    {i18next.language ===
                                                                                        "sid" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .sid}{" "}
                                                                                    {i18next.language ===
                                                                                        "afar" &&
                                                                                        listItem
                                                                                            .question
                                                                                            .afar}
                                                                                </div>
                                                                            </AccordionHeader>

                                                                            <AccordionBody>
                                                                                <div className='flex gap-4 text-sm leading-tight text-left text-black '>
                                                                                    <p className='mr-8 text-justify '>
                                                                                        {i18next.language ===
                                                                                            "en" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .en}
                                                                                        {i18next.language ===
                                                                                            "so" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .en}
                                                                                        {i18next.language ===
                                                                                            "amh" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .am}
                                                                                        {i18next.language ===
                                                                                            "or" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .or}
                                                                                        {i18next.language ===
                                                                                            "tgr" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .tgr}
                                                                                        {i18next.language ===
                                                                                            "sid" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .sid}{" "}
                                                                                        {i18next.language ===
                                                                                            "afar" &&
                                                                                            listItem
                                                                                                .answer
                                                                                                .afar}
                                                                                    </p>
                                                                                </div>
                                                                            </AccordionBody>
                                                                        </Accordion>
                                                                    </div>
                                                                )
                                                            )}
                                                    </div>
                                                </div>
                                            </Fragment>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <></>
                            )}
                        </div>
                    </div>
                </div>
            ) : (
                <></>
            )}
        </>
    );
};

export default Faq;
