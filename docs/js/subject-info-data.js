(function () {
  "use strict";

  /* Official EDB / HKEAA curriculum notes for 2026-2027 S3 → 2027-2028 S4 electives.
     Intros are short factual summaries of published Curriculum and Assessment Guides
     or Applied Learning course documents. Do not invent syllabus content.
     Official document links must match the subject's medium:
     CMI → Chinese official files only; EMI → English official files only.
     If the matching-language official file is unavailable, omit the link and add an honest note.
     Do not fall back to the other language. M2 follows the compulsory-part language,
     so both Chinese and English official curriculum files may be listed when both work. */

  var INDEX = {
    te: "https://www.edb.gov.hk/tc/curriculum-development/kla/technology-edu/curriculum-doc/",
    pshe: "https://www.edb.gov.hk/tc/curriculum-development/kla/pshe/curriculum-documents.html",
    sci: "https://www.edb.gov.hk/tc/curriculum-development/kla/science-edu/curriculum-documents.html",
    arts: "https://www.edb.gov.hk/tc/curriculum-development/kla/arts-edu/curriculum-docs/",
    pe: "https://www.edb.gov.hk/tc/curriculum-development/kla/pe/curriculum-doc/index.html",
    math: "https://www.edb.gov.hk/tc/curriculum-development/kla/ma/curr/index2.html",
    apl: "https://www.edb.gov.hk/tc/curriculum-development/cross-kla-studies/applied-learning/index.html",
    aplCourses: "https://www.edb.gov.hk/tc/curriculum-development/cross-kla-studies/applied-learning/course-information/index.html",
    apl2628: "https://www.edb.gov.hk/tc/curriculum-development/cross-kla-studies/applied-learning/course-information/2026-2028/index.html"
  };

  var INDEX_EN = {
    te: "https://www.edb.gov.hk/en/curriculum-development/kla/technology-edu/curriculum-doc/",
    pshe: "https://www.edb.gov.hk/en/curriculum-development/kla/pshe/curriculum-documents.html",
    sci: "https://www.edb.gov.hk/en/curriculum-development/kla/science-edu/curriculum-documents.html",
    arts: "https://www.edb.gov.hk/en/curriculum-development/kla/arts-edu/curriculum-docs/",
    pe: "https://www.edb.gov.hk/en/curriculum-development/kla/pe/curriculum-doc/index.html",
    math: "https://www.edb.gov.hk/en/curriculum-development/kla/ma/curr/index2.html",
    apl: "https://www.edb.gov.hk/en/curriculum-development/cross-kla-studies/applied-learning/index.html",
    aplCourses: "https://www.edb.gov.hk/en/curriculum-development/cross-kla-studies/applied-learning/course-information/index.html",
    apl2628: "https://www.edb.gov.hk/en/curriculum-development/cross-kla-studies/applied-learning/course-information/2026-2028/index.html"
  };

  var APL_NOTE_CMI =
    "本屆中三同學預計於 2027/28 學年升讀中四，並於 2030 年應考香港中學文憑考試。" +
    "教育局截至本頁編製時，尚未公布應考 2030 年文憑試（2028-30 年度）的獨立應用學習課程資料頁；" +
    "2027-29 課程資料目錄亦未見上載，官方《應用學習課程簡介 2027-29》中文版現時亦無法開啟（檔案不存在）。" +
    "以下提供教育局應用學習中文總覽，以及同名課程於 2026-28 年度（應考 2028 年文憑試）的官方中文課程資料，供認識科目之用。" +
    "實際課程內容、教學語言及開辦安排，請以教育局最新公布及學校安排為準。";

  var APL_NOTE_EMI =
    "本屆中三同學預計於 2027/28 學年升讀中四，並於 2030 年應考香港中學文憑考試。" +
    "教育局截至本頁編製時，尚未公布應考 2030 年文憑試（2028-30 年度）的獨立應用學習課程資料頁；" +
    "2027-29 課程資料目錄亦未見上載。以下提供教育局應用學習英文總覽、已公布的《應用學習課程簡介 2027-29》" +
    "（英文版，該屆應考 2029 年文憑試），以及同名課程於 2026-28 年度（應考 2028 年文憑試）的官方英文課程資料，供認識科目之用。" +
    "實際課程內容、教學語言及開辦安排，請以教育局最新公布及學校安排為準。";

  var CURRICULA = {
    bafs: {
      officialName: "企業、會計與財務概論",
      intro:
        "企業、會計與財務概論（Business, Accounting and Financial Studies，簡稱 BAFS）是高中選修科目。" +
        "根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2020 年 10 月更新，由 2022/23 學年中四起實施，並適用於 2025 年及以後的香港中學文憑考試），" +
        "課程宗旨是讓學生在高中掌握基本的商業知識和技能，建立正面的價值觀和積極的態度，以便日後恰如其分地擔當消費者、投資者、僱員及／或企業家等角色；" +
        "並培養研究、分析、溝通、明辨性思考及解難等共通能力，為生活、學習及就業作準備。" +
        "本校分別以中文（企會財）及英文（BAFS）開辦，兩班使用同一套官方課程。",
      linksCmi: [
        { label: "教育局課程及評估指引（2020年10月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/technology-edu/curriculum-doc/BAFS C&A Guide_c_oct 2020_clean.pdf" },
        { label: "教育局課程文件一覽（科技教育，中文版）", url: INDEX.te },
      ],
      linksEmi: [
        { label: "教育局課程及評估指引（2020年10月更新，英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/technology-edu/curriculum-doc/BAFS C&A Guide_e_oct 2020_clean.pdf" },
        { label: "教育局課程文件一覽（科技教育，英文版）", url: INDEX_EN.te },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/bafs/SamplePaper-2025-BAFS-C.pdf" },
        emi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/bafs/SamplePaper-2025-BAFS-E.pdf" }
      }
    },
    chem: {
      officialName: "化學",
      intro:
        "化學是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2018 年 6 月／8 月更新），" +
        "課程宗旨是為學生提供與化學相關的學習經歷，培養科學素養，以便學生積極投身於迅速變化的知識型社會，並在相關領域進一步學習或為就業作準備，成為科學與科技的終身學習者。" +
        "課程期望學生對化學保持興趣與好奇心，建構及應用化學知識，掌握科學探索技能，並能就與化學有關的議題作出明智判斷。本校以英文修讀。",
      linksEmi: [
        { label: "教育局課程及評估指引（2018年更新，英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/science-edu/Chem_C_and_A_Guide_updated_Eng_22082018.pdf" },
        { label: "教育局課程文件一覽（科學教育，英文版）", url: INDEX_EN.sci },
        { label: "考評局樣本試題及參考答案（2032年及往後香港中學文憑考試適用，英文版）", url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/chem/CHEM-SQ-2032-E.pdf" },
        { label: "考評局考生表現示例（Samples of Candidates' Performance）", url: "https://www.hkeaa.edu.hk/en/hkdse/hkdse_subj.html?A2&2&7_25" },
      ],
      samplePapers: {
        emi: { note: "考評局科目頁所列的化學科英文版樣本試卷 PDF 現時仍無法開啟（會轉到「找不到網頁」）。上方「考生表現示例」是考評局公布的化學科英文版考生表現示例頁，並非樣本試卷。" }
      }
    },
    chist: {
      officialName: "中國歷史",
      intro:
        "中國歷史是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2015 年 11 月更新），" +
        "課程宗旨是讓學生理解重要歷史事件的由來、發展及相互關係，掌握事物的變革軌跡及發展趨勢，以古鑑今；" +
        "整理、綜合及分析歷史資料，運用歷史探究方法，提升思辨及評價史事的能力；" +
        "並體會中外文化交流的意義，欣賞中國文化的特質與價值。本校以中文修讀。",
      linksCmi: [
        { label: "教育局課程及評估指引（2015年11月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/CHistCAGuide_updated_c_20180108_clean.pdf" },
        { label: "教育局課程文件一覽（個人、社會及人文教育，中文版）", url: INDEX.pshe },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/tc/HKDSE/assessment/subject_information/category_a_subjects/chi_hist/or/SamplePaper_CHIST_2030.html" }
      }
    },
    geog: {
      officialName: "地理",
      intro:
        "地理是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2022 年 7 月更新），" +
        "課程旨在幫助學生理解人們所居住的地球，並從空間角度認識和闡釋地球上各種現象及形貌的分布、作用、相互作用、轉變，以及人類對相關議題的反應和處理；" +
        "進行地理探究，發展終身學習能力；欣賞本地及全球自然環境，明白推動可持續發展的重要性；並培養公民精神和全球視野。" +
        "本校「地理1」與「地理3」為同一科目，分別編排在 X1 與 X3，均以中文修讀。",
      linksCmi: [
        { label: "教育局課程及評估指引（2022年7月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/Geography C&A Guide 2022-chi.pdf" },
        { label: "教育局課程及評估指引補充資料（2025年，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/supplementary_notes-final-chi.pdf" },
        { label: "教育局課程文件一覽（個人、社會及人文教育，中文版）", url: INDEX.pshe },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/geog/geog-SamplePaper-Paper1-2-c.pdf" }
      }
    },
    ict: {
      officialName: "資訊及通訊科技",
      intro:
        "資訊及通訊科技是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2021，由 2022/23 學年中四起適用，並適用於 2025 年及以後的香港中學文憑考試），" +
        "課程旨在教授資訊、通訊及電腦系統的基本知識、概念及應用；發展解難、溝通、慎思明辨及創意思維；" +
        "培養學生成為能幹、有效率及有自信的資訊及通訊科技使用者，懂得分辨並有道德地使用資訊及通訊科技，以支援終身學習；" +
        "並體會資訊及通訊科技對知識型社會的影響。本校以中文修讀。",
      linksCmi: [
        { label: "教育局課程及評估指引（2021，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/technology-edu/curriculum-doc/ICT_C&A Guide_c_final.pdf" },
        { label: "教育局課程文件一覽（科技教育，中文版）", url: INDEX.te },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/ict/ict-SamplePaper-Paper1-2D-c.pdf" }
      }
    },
    hmsc: {
      officialName: "健康管理與社會關懷",
      intro:
        "健康管理與社會關懷是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2015 年 11 月更新），" +
        "課程旨在讓學生理解及分析在人生不同發展階段和社會情境下，生理、社會心理、生態及文化層面所涉及的健康與社會關懷問題，並可採取相應行動；" +
        "認識創造和維持健康社區的方法；培養研究、分析及評鑑有關議題的基本能力；並理解個人在家庭、社區、工作場所及社會中應擔當的角色。本校以中文修讀。",
      linksCmi: [
        { label: "教育局課程及評估指引（2015年11月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/technology-edu/curriculum-doc/HMSC_CA_Guide_c_2015.pdf" },
        { label: "教育局課程文件一覽（科技教育，中文版）", url: INDEX.te },
      ],
      samplePaperNote: "考評局健康管理與社會關懷科目頁面仍列有中文版樣本試卷，但該官方 PDF 現時仍無法開啟（會轉到「找不到網頁」）。此科的「其他資源」亦未有可下載的官方中文版樣本試卷或樣本試題。"
    },
    bio: {
      officialName: "生物",
      intro:
        "生物是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2015 年 11 月更新），" +
        "課程宗旨是為學生提供與生物學相關的學習經歷，培養科學素養，讓他們在與生命科學相關的領域中進一步學習或為就業作準備，並成為科學與科技的終身學習者。" +
        "課程期望學生培養對生物學的興趣和對生物世界的好奇心，尊重一切生物及環境，建構和應用生物學知識，並培養科學探究技能。" +
        "本校分別以中文（生物）及英文（Biology）開辦，兩班使用同一套官方課程。",
      linksCmi: [
        { label: "教育局課程及評估指引（2015年11月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/science-edu/Bio_C_and_A_Guide_updated_c_20151126.pdf" },
        { label: "教育局課程文件一覽（科學教育，中文版）", url: INDEX.sci },
      ],
      linksEmi: [
        { label: "教育局課程及評估指引（2015年11月更新，英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/science-edu/Bio_C_and_A_Guide_updated_e_20151126.pdf" },
        { label: "教育局課程文件一覽（科學教育，英文版）", url: INDEX_EN.sci },
        { label: "考評局樣本試題及參考答案（2032年及往後香港中學文憑考試適用，英文版）", url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/bio/BIO-SQ-2032-E.pdf" },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/bio/bio-sample-papers-c.pdf" },
        emi: { note: "考評局科目頁所列的生物科英文版樣本試卷 PDF 現時仍無法開啟（會轉到「找不到網頁」）。上方連結是考評局公布的英文版樣本試題及參考答案（2032年及往後適用），並非樣本試卷。" }
      }
    },
    econ: {
      officialName: "經濟",
      intro:
        "經濟是高中選修科目。本屆升讀中四的同學預期應考 2028 年或以後的香港中學文憑考試，因此適用教育局已公布、於 2025 年更新的《課程及評估指引》（適用於 2028 年起的香港中學文憑經濟科考試）。" +
        "根據該指引，課程旨在幫助學生培養從經濟學角度探究人類行為及社會議題的興趣；掌握經濟學的基礎知識，了解身處的世界；" +
        "藉培養經濟分析能力，具備對不同議題進行推論及理性選擇的能力；並成為有識見和負責任的公民。" +
        "本校分別以中文（經濟）及英文（Economics）開辦，兩班使用同一套官方課程。",
      linksCmi: [
        { label: "教育局課程及評估指引（2025年更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/Econ_C&A_Guide_C_with_updates_in_2025.pdf" },
        { label: "教育局課程及評估指引補充文件（2025年更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/Econ_supplementary_doc_Chi_with_updates_in_2025.pdf" },
        { label: "教育局課程文件一覽（個人、社會及人文教育，中文版）", url: INDEX.pshe },
      ],
      linksEmi: [
        { label: "教育局課程及評估指引（2025年更新，英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/pshe/Econ_C&A_Guide_E_with_updates_in_2025.pdf" },
        { label: "教育局課程及評估指引補充文件（2025年更新，英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/pshe/Econ_supplementary_doc_Eng_with_updates_in_2025.pdf" },
        { label: "教育局課程文件一覽（個人、社會及人文教育，英文版）", url: INDEX_EN.pshe },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/econ/SamplePaper-2025-ECON-C.pdf" },
        emi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/econ/SamplePaper-2025-ECON-E.pdf" }
      }
    },
    hist: {
      officialName: "歷史",
      intro:
        "歷史是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2015 年 11 月更新），" +
        "課程宗旨是使學生能透過認識現今世界的源起及發展，了解自己在現今社會的定位；" +
        "在探索歷史議題的過程中，培養明辨性思考、溝通技巧及作出明智判斷的能力；" +
        "以公正持平、設身處地的態度，從不同角度審視過去與當代事件；並培養國民意識及全球公民意識。本校以中文修讀。",
      linksCmi: [
        { label: "教育局課程及評估指引（2015年11月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/Hist_C&A_Guide_c_20180109.pdf" },
        { label: "教育局課程文件一覽（個人、社會及人文教育，中文版）", url: INDEX.pshe },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/tc/HKDSE/assessment/subject_information/category_a_subjects/hist/or/SamplePaper_HIST_2030.html" }
      }
    },
    phy: {
      officialName: "物理",
      intro:
        "物理是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2015 年 11 月更新），" +
        "課程宗旨是為學生提供與物理學相關的學習經歷，培養學生的科學素養，以便學生積極投身於迅速變化的知識型社會之中；使他們在與物理學相關的領域中進一步學習或為就業作好準備，並成為科學與科技的終身學習者。" +
        "課程期望學生對物理世界產生興趣，保持好奇心和求知欲，建構及應用物理學知識，掌握科學探索技能，並能就相關議題作出明智判斷。" +
        "本校分別以英文（Physics）及中文（物理）開辦，兩班使用同一套官方課程。",
      linksCmi: [
        { label: "教育局課程及評估指引（2015年11月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/science-edu/Phy_C_and_A_Guide_updated_c_20151126.pdf" },
        { label: "教育局課程文件一覽（科學教育，中文版）", url: INDEX.sci },
      ],
      linksEmi: [
        { label: "教育局課程及評估指引（2015年11月更新，英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/science-edu/Phy_C_and_A_Guide_updated_e_20151126.pdf" },
        { label: "教育局課程文件一覽（科學教育，英文版）", url: INDEX_EN.sci },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/phy/SamplePaper-2024-PHY-C.pdf" },
        emi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/phy/SamplePaper-2024-PHY-E.pdf" }
      }
    },
    th: {
      officialName: "旅遊與款待",
      intro:
        "旅遊與款待是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2015 年 11 月更新），" +
        "課程宗旨是讓學生更加明白旅遊及款待業對社會、國家和世界的重要性；全面了解旅遊及款待業，特別是旅遊業體系和業界所注重的款待客人的技巧、個人質素及態度；" +
        "認識東道主的重要性；在日常生活中應用本科概念和知識；了解有助產業可持續發展的正面價值觀及態度；並探索升學及就業途徑。本校以中文修讀。",
      linksCmi: [
        { label: "教育局課程及評估指引（2015年11月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/6.THS_C&A_Chi_Guide_c(2015.11.24)PSHE section.pdf" },
        { label: "教育局課程文件一覽（個人、社會及人文教育，中文版）", url: INDEX.pshe },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/ths/ths-SamplePaper-Paper1-2-c.pdf" }
      }
    },
    va: {
      officialName: "視覺藝術",
      intro:
        "視覺藝術是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2015 年 11 月更新），" +
        "課程旨在使學生能夠豐富美感和藝術經驗；加強具審美和明辨性思考的欣賞，以及創作不同形式視覺藝術作品的能力；" +
        "透過自主和開放的藝術學習探究過程，發展感知能力、共通能力及多角度觀點；透過探究多元文化藝術，加強對文化及跨文化的了解；" +
        "並獲得基礎學習，以備日後繼續接受與藝術和創意工業有關的教育或從事相關工作。本校以中文修讀。",
      linksCmi: [
        { label: "教育局課程及評估指引（2015年11月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/arts-edu/curriculum-docs/VA_CA_Guide_c-100418.pdf" },
        { label: "教育局課程文件一覽（藝術教育，中文版）", url: INDEX.arts },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/va/va-SamplePaper-Paper1-2-c.pdf" }
      }
    },
    m2: {
      officialName: "數學延伸部分單元二（代數與微積分）",
      showBothLanguages: true,
      intro:
        "數學延伸單元2（M2）屬高中數學課程的延伸部分，正式名稱為單元二（代數與微積分）。" +
        "根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《數學課程及評估指引（中四至中六）》（2007，2026 年 11 月更新），" +
        "延伸部分設有兩個單元，為有意繼續進修需要更多數學知識作為基礎的學科，或有意發展自然科學、電腦、科技和工程等事業的學生而設；學生最多修讀其中一個單元。" +
        "單元二重視深入的數學內容，為日後選修數學或從事與數學有密切關聯的專業的學生而設。" +
        "公開考試成績會分必修部分、單元一及單元二報告。",
      linksCmi: [
        { label: "教育局數學課程及評估指引（2026年11月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/ma/curr/CA_2017_tc_202611.pdf" },
        { label: "教育局高中數學課程闡釋（單元二）（中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/ma/res/m2_chi.pdf" },
        { label: "教育局課程文件一覽（數學教育，中文版）", url: INDEX.math },
      ],
      linksEmi: [
        { label: "教育局數學課程及評估指引（2026年11月更新，英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/CA_2017_e_202611.pdf" },
        { label: "教育局高中數學課程闡釋（單元二）（英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/res/m2_eng.pdf" },
        { label: "教育局課程文件一覽（數學教育，英文版）", url: INDEX_EN.math },
      ],
      linksNote: "請選用與數學科必修部份相同語言的官方課程文件。",
      samplePaperNote: "考評局數學科設有「練習卷」專頁，但截至核對時該頁並無可供下載的單元二練習卷或樣本試卷檔案；亦未找到其他仍有效的官方數學延伸部分單元二（M2）模擬試卷／練習卷 PDF。此科並非必修部分樣本試卷。請以考評局最新公布為準。"
    },
    music: {
      officialName: "音樂",
      intro:
        "音樂是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2024 年 9 月更新，由 2024/25 學年中四級開始適用，並適合於 2027 年應考香港中學文憑考試的學生；此為教育局現時公布的最新版本，其後年屆安排請以官方最新文件為準），" +
        "課程設有聆聽、演奏、創作三個必修單元，學習目標包括培養創意及想像力、發展音樂技能與過程、培養評賞音樂的能力，以及認識音樂的情境。" +
        "本校此科以聯校合辦課程形式開辦，課程內容仍為香港中學文憑考試甲類音樂科。本校暫以中文修讀標示，如有更新會再作修正。",
      linksCmi: [
        { label: "教育局課程及評估指引（2024年9月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/arts-edu/curriculum-docs/mus_c_and_a_c_2024.pdf" },
        { label: "教育局課程文件一覽（藝術教育，中文版）", url: INDEX.arts },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/tc/HKDSE/assessment/subject_information/category_a_subjects/music/sap/2027.html" }
      }
    },
    pe: {
      officialName: "體育",
      intro:
        "體育是高中選修科目。根據課程發展議會與香港考試及評核局聯合編訂、教育局公布的《課程及評估指引》（2007，2023 年 7 月更新，由 2023/24 學年中四級開始適用，並適用於 2026 年及以後的香港中學文憑考試），" +
        "課程宗旨是使學生能夠掌握體育的知識與技能並培養積極的態度，俾能自我調控地實踐活躍及健康的生活；成為活力充沛、活躍及健康生活的典範，關心並以實際行動建構健康社區的盡責公民；把體育技能融入理論學習以增強理解及拓展高階思維；將體育、運動及康樂方面的知識結合其他科目並建構新知識，為日後升學和事業發展做好準備；應用理論以增強相關表現或參與；培養與體育相關的正面價值觀、積極的態度和良好道德行為；以及提升共通能力，促進終身學習。" +
        "本校此科以聯校合辦課程形式開辦，課程內容仍為香港中學文憑考試甲類體育科。本校暫以中文修讀標示，如有更新會再作修正。",
      linksCmi: [
        { label: "教育局課程及評估指引（2023年7月更新，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pe/curriculum-doc/PE C&A Guide_c.pdf" },
        { label: "教育局課程文件一覽（體育，中文版）", url: INDEX.pe },
      ],
      samplePapers: {
        cmi: { url: "https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/pe/pe-SamplePaper-Paper1-2-c.pdf" }
      }
    },
    apl_eng: {
      officialName: "應用學習（職業英語）— 服務業專業英語",
      isApl: true,
      aplNote: APL_NOTE_EMI,
      intro:
        "「服務業專業英語」為教育局應用學習課程，官方名稱為「應用學習（職業英語）— 服務業專業英語」（Applied Learning (Vocational English) – English for Service Professionals）。" +
        "根據教育局已公布的 2026-28 年度課程資料（該屆應考 2028 年文憑試），課程由香港大學專業進修學院提供，屬媒體及傳意／語文與文化組別，教學語言為英語。" +
        "該份課程資料列出的學習成果包括：較有信心地應付一般工作情境及特定行業以英語溝通的需要；在相熟情境中理解聽說讀寫文本並以合理清晰及得體的方式參與口語及書面溝通；以及加深自我認識，探索升學及職業發展方向。" +
        "本校此科以英文修讀。",
      linksEmi: [
        { label: "教育局應用學習網頁（英文版）", url: INDEX_EN.apl },
        { label: "教育局應用學習課程資料（英文版）", url: INDEX_EN.aplCourses },
        { label: "教育局應用學習課程資料（2026-28年度，英文版）", url: INDEX_EN.apl2628 },
        { label: "教育局應用學習課程簡介 2027-29（英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/cross-kla-studies/applied-learning/ref-and-resources/applied-learning-prospectus/ApL Prospectus_2027-29_Final.pdf" },
        { label: "同名課程資料（2026-28年度，應考2028年文憑試，英文版）", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/cross-kla-studies/applied-learning/course-information/2026-2028/16_Eng for Service Prof(26-28)_e.pdf" },
      ],
      samplePaperNote: "此應用學習課程並無考評局公布的香港中學文憑試官方模擬試卷（Sample Paper）。應用學習科目一般以評估計劃及學生表現示例作參考，並非甲類科目的樣本試卷。"
    },
    apl_cmed: {
      officialName: "中醫藥學基礎",
      isApl: true,
      aplNote: APL_NOTE_CMI,
      intro:
        "「中醫藥學基礎」為教育局應用學習課程。根據教育局已公布的 2026-28 年度課程資料（該屆應考 2028 年文憑試），課程由香港大學專業進修學院提供，屬應用科學／醫療科學及健康護理組別，教學語言為中文。" +
        "該份課程資料列出的學習成果包括：了解中醫藥學概況和專業操守；認識中醫理論的基本概念（包括陰陽五行、臟腑、精氣血津液、經脈、病因病機等）；了解中醫診斷方法（四診、八綱）；認識常用中藥和方劑的基本知識；並探索升學及職業發展方向。" +
        "本校此科以中文修讀。",
      linksCmi: [
        { label: "教育局應用學習網頁（中文版）", url: INDEX.apl },
        { label: "教育局應用學習課程資料（中文版）", url: INDEX.aplCourses },
        { label: "教育局應用學習課程資料（2026-28年度，中文版）", url: INDEX.apl2628 },
        { label: "同名課程資料（2026-28年度，應考2028年文憑試，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/cross-kla-studies/applied-learning/course-information/2026-2028/38_Chi Medicine(26-28)_c.pdf" },
      ],
      samplePaperNote: "此應用學習課程並無考評局公布的香港中學文憑試官方模擬試卷（Sample Paper）。應用學習科目一般以評估計劃及學生表現示例作參考，並非甲類科目的樣本試卷。"
    },
    apl_mkt_ai: {
      officialName: "意見領袖市場學與生成式人工智能",
      isApl: true,
      aplNote: APL_NOTE_CMI,
      intro:
        "「意見領袖市場學與生成式人工智能」為教育局應用學習課程。根據教育局已公布的 2026-28 年度課程資料（該屆應考 2028 年文憑試；2025 年 11 月擬稿），課程由香港伍倫貢學院提供，屬商業、管理及法律／商業學組別；該份文件列明教學語言為中文或英文，本校此科以中文修讀。" +
        "該份課程資料列出的學習成果包括：認識關鍵意見領袖（KOL）在現代營銷策略中的角色和影響；描述人工智能科技如何改變營銷實踐；應用生成式人工智能工具創建和優化營銷內容；初步認識人工智能的道德原則；並探索升學及職業發展方向。",
      linksCmi: [
        { label: "教育局應用學習網頁（中文版）", url: INDEX.apl },
        { label: "教育局應用學習課程資料（中文版）", url: INDEX.aplCourses },
        { label: "教育局應用學習課程資料（2026-28年度，中文版）", url: INDEX.apl2628 },
        { label: "同名課程資料（2026-28年度，應考2028年文憑試，中文版）", url: "https://www.edb.gov.hk/attachment/tc/curriculum-development/cross-kla-studies/applied-learning/course-information/2026-2028/26_KOL Marketing and GenAI(26-28)_c.pdf" },
      ],
      samplePaperNote: "此應用學習課程並無考評局公布的香港中學文憑試官方模擬試卷（Sample Paper）。應用學習科目一般以評估計劃及學生表現示例作參考，並非甲類科目的樣本試卷。"
    }
  };

  var CODE_TO_CURRICULUM = {
    x1_bafs_cmi: "bafs",
    x1_bafs: "bafs",
    x1_chem: "chem",
    x1_chist: "chist",
    x1_geog: "geog",
    x1_ict: "ict",
    x1_hmsc: "hmsc",
    x2_bio: "bio",
    x2_econ: "econ",
    x2_econ_emi: "econ",
    x2_hist: "hist",
    x2_phy: "phy",
    x2_th: "th",
    x2_va: "va",
    x3_bio: "bio",
    x3_phy: "phy",
    x3_geog: "geog",
    x3_m2: "m2",
    x3_music: "music",
    x3_pe: "pe",
    x3_apl_eng: "apl_eng",
    x3_apl_cmed: "apl_cmed",
    x3_apl_mkt_ai: "apl_mkt_ai"
  };

  /* Static copy of subject_choice_subjects (academic_year 2026-2027), used as a
     fallback for the public 認識科目 page when nobody is signed in (anon cannot
     read the table under RLS), when Supabase is unavailable, or when the query fails. */
  function catalogRow(code, block, displayName, sortOrder, medium, pairGroup, isApl) {
    return {
      code: code,
      academic_year: "2026-2027",
      block: block,
      display_name: displayName,
      sort_order: sortOrder,
      is_apl: !!isApl,
      medium: medium,
      pair_group: pairGroup || null
    };
  }
  var SUBJECTS_CATALOG = [
    catalogRow("x1_bafs_cmi", "x1", "企會財", 1, "cmi", "bafs"),
    catalogRow("x1_bafs", "x1", "BAFS", 2, "emi", "bafs"),
    catalogRow("x1_chem", "x1", "Chemistry", 3, "emi"),
    catalogRow("x1_chist", "x1", "中國歷史", 4, "cmi"),
    catalogRow("x1_geog", "x1", "地理1", 5, "cmi", "geog"),
    catalogRow("x1_ict", "x1", "資訊及通訊科技", 6, "cmi"),
    catalogRow("x1_hmsc", "x1", "健康管理與社會關懷", 7, "cmi"),
    catalogRow("x2_bio", "x2", "生物", 1, "cmi", "bio"),
    catalogRow("x2_econ", "x2", "經濟", 2, "cmi", "econ"),
    catalogRow("x2_econ_emi", "x2", "Economics", 3, "emi", "econ"),
    catalogRow("x2_hist", "x2", "歷史", 4, "cmi"),
    catalogRow("x2_phy", "x2", "Physics", 5, "emi", "phy"),
    catalogRow("x2_th", "x2", "旅遊與款待", 6, "cmi"),
    catalogRow("x2_va", "x2", "視覺藝術", 7, "cmi"),
    catalogRow("x3_bio", "x3", "Biology", 1, "emi", "bio"),
    catalogRow("x3_phy", "x3", "物理", 2, "cmi", "phy"),
    catalogRow("x3_geog", "x3", "地理3", 3, "cmi", "geog"),
    catalogRow("x3_m2", "x3", "數學延伸單元2 (M2)", 4, "emi"),
    catalogRow("x3_apl_eng", "x3", "服務業專業英語(ApL)", 5, "emi", null, true),
    catalogRow("x3_apl_cmed", "x3", "中醫藥學基礎(ApL)", 6, "cmi", null, true),
    catalogRow("x3_apl_mkt_ai", "x3", "意見領袖市場學與生成式人工智能(APL)", 7, "cmi", null, true),
    catalogRow("x3_music", "x3", "音樂（聯校合辦課程）", 8, "cmi"),
    catalogRow("x3_pe", "x3", "體育（聯校合辦課程）", 9, "cmi")
  ];

  window.LWFSS_SUBJECT_INFO_DATA = {
    curricula: CURRICULA,
    codeToCurriculum: CODE_TO_CURRICULUM,
    indexes: INDEX,
    indexesEn: INDEX_EN,
    subjectsCatalog: SUBJECTS_CATALOG
  };
})();
