import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Navigation, Volume2, VolumeX, ArrowRight, ArrowLeft, CheckCircle2, Image as ImageIcon, Star } from "lucide-react";
// 新しい画像をインポート
import img00 from "../../imports/タイトル_1.png";
import img01 from "../../imports/3F正面玄関_1.png";
import img02 from "../../imports/3F正面玄関_2.png";
import img03 from "../../imports/正面エレベーター_1.png";
import img04 from "../../imports/4F途中経路_8.png";
import img05 from "../../imports/4F途中経路_10.png";
import img06 from "../../imports/講堂前_2.png";
import img07 from "../../imports/講堂前_3.png";
import img08 from "../../imports/4F途中経路_11.png";
import img09 from "../../imports/講堂デルタビスタ間_1.png";
import img10 from "../../imports/デルタビスタ_1.png";
import img11 from "../../imports/デルタビスタ_2.png";
import img12 from "../../imports/デルタビスタ階段_5.png";
import img13 from "../../imports/デルタビスタ階段_1.png";
import img14 from "../../imports/デルタビスタ階段_2.png";
import img15 from "../../imports/デルタビスタ階段_3.png";
import img16 from "../../imports/プレゼンテーションベイ_1.png";
import img17 from "../../imports/プレゼンテーションベイ_3.png";
import img18 from "../../imports/食堂前_1.png";
import img19 from "../../imports/1F正面玄関_1.png";
import img20 from "../../imports/正面グラウンド_4.png";
import img21 from "../../imports/正面グラウンド_5.png";
import img22 from "../../imports/4F途中経路_9.png";
import img23 from "../../imports/4F途中経路_5.png";
import img24 from "../../imports/4F途中経路_2.png";
import img25 from "../../imports/4F途中経路_6.png";
import img26 from "../../imports/4F途中経路_4.png";
import img27 from "../../imports/デルタビスタ_3.png";
import img28 from "../../imports/講堂デルタビスタ間_2.png";
import img29 from "../../imports/講堂前_1.png";
import img30 from "../../imports/ロゴ_1.png";
import img31 from "../../imports/プレゼンテーションベイ_2.png";
import img32 from "../../imports/情報ライブラリ_1.png";
import img33 from "../../imports/3F通路_1.png";
import img34 from "../../imports/体育館_1.png";
import img35 from "../../imports/体育館_2.png";
import img36 from "../../imports/研究棟_1.png";
import img37 from "../../imports/研究棟_2.png";
import img38 from "../../imports/研究棟_3.png";
import img39 from "../../imports/研究棟_4.png";
import img40 from "../../imports/研究棟_5.png";
import img41 from "../../imports/4F途中経路_3.png";
import img42 from "../../imports/4F途中通路_1.png";
import img43 from "../../imports/事務局_3.png";
import img44 from "../../imports/事務局_1.png";
import img45 from "../../imports/事務局_2.png";
import img46 from "../../imports/購買_2.png";
import img47 from "../../imports/食堂前_3.png";
import img48 from "../../imports/食堂前_2.png";
import img49 from "../../imports/3F玄関_3.png";
import img50 from "../../imports/駐車場裏_1.png";
import img51 from "../../imports/駐車場裏_2.png";
import img52 from "../../imports/駐車場裏_3.png";
import img53 from "../../imports/駐車場裏_4.png";
import img54 from "../../imports/駐車場裏_5.png";
import img55 from "../../imports/研究棟裏_1.png";
import img56 from "../../imports/研究棟裏_2.png";
import img57 from "../../imports/正面グラウンド_1.png";
import img58 from "../../imports/バス停並木道_1.png";
import img59 from "../../imports/バス停並木道_2.png";
import img60 from "../../imports/ミュージアム_1.png";



import confetti from "canvas-confetti";
import { playClickSound, playSuccessSound } from "../utils/soundEffects";

import A01 from "../../imports/A01.wav";
import A02 from "../../imports/A02.wav";
import A03 from "../../imports/A03.wav";
import A04 from "../../imports/A04.wav";
import A05 from "../../imports/A05.wav";
import A06 from "../../imports/A06.wav";
import A07 from "../../imports/A07.wav";
import A08 from "../../imports/A08.wav";
import A09 from "../../imports/A09.wav";
import A10 from "../../imports/A10.wav";
import A11 from "../../imports/A11.wav";
import A12 from "../../imports/A12.wav";
import A13 from "../../imports/A13.wav";
import B01 from "../../imports/B01.wav";
import B02 from "../../imports/B02.wav";
import B03 from "../../imports/B03.wav";
import B04 from "../../imports/B04.wav";
import B05 from "../../imports/B05.wav";
import B06 from "../../imports/B06.wav";
import B07 from "../../imports/B07.wav";
import B08 from "../../imports/B08.wav";
import B09 from "../../imports/B09.wav";
import B10 from "../../imports/B10.wav";
import B11 from "../../imports/B11.wav";
import B12 from "../../imports/B12.wav";
import B13 from "../../imports/B13.wav";
import B14 from "../../imports/B14.wav";
import B15 from "../../imports/B15.wav";
import B16 from "../../imports/B16.wav";
import C01 from "../../imports/C01.wav";
import C02 from "../../imports/C02.wav";
import C03 from "../../imports/C03.wav";
import C04 from "../../imports/C04.wav";
import C05 from "../../imports/C05.wav";
import C06 from "../../imports/C06.wav";
import C07 from "../../imports/C07.wav";
import C08 from "../../imports/C08.wav";
import C09 from "../../imports/C09.wav";
import C10 from "../../imports/C10.wav";
import C11 from "../../imports/C11.wav";
import C12 from "../../imports/C12.wav";
import C13 from "../../imports/C13.wav";
import C14 from "../../imports/C14.wav";
import C15 from "../../imports/C15.wav";
import C16 from "../../imports/C16.wav";
import C17 from "../../imports/C17.wav";
import C18 from "../../imports/C18.wav";
import D01 from "../../imports/D01.wav";
import D02 from "../../imports/D02.wav";
import D03 from "../../imports/D03.wav";
import D04 from "../../imports/D04.wav";
import D05 from "../../imports/D05.wav";
import D06 from "../../imports/D06.wav";
import D07 from "../../imports/D07.wav";
import D08 from "../../imports/D08.wav";
import D09 from "../../imports/D09.wav";
import D10 from "../../imports/D10.wav";
import D11 from "../../imports/D11.wav";
import E01 from "../../imports/E01.wav";
import E02 from "../../imports/E02.wav";
import E03 from "../../imports/E03.wav";
import E04 from "../../imports/E04.wav";
import E05 from "../../imports/E05.wav";
import E06 from "../../imports/E06.wav";
import E07 from "../../imports/E07.wav";
import E08 from "../../imports/E08.wav";
import E09 from "../../imports/E09.wav";


interface TourStep {
  id: string;
  title: string;
  description: string;
  audioFile?: string;
  backgroundImages: string[]; // 1つでも配列 [image] として定義します
}

interface TourGuideProps {
  routeId: string;
  onBackgroundChange: (image: string) => void;
}

const tourSteps: Record<string, TourStep[]> = {
  scenic: [
    {
      id: "step1",
      title: "3F玄関",
      description: "スタートします。ここから絶景コースが始まります。",
      //audioText: "3階玄関からスタートします。ここから絶景コースが始まります。",
      audioFile: A01, // 音声ファイルを使用する場合はここを戻す
      backgroundImages: [img01, img02]
    },
    {
      id: "step2",
      title: "",
      description: "正面エレベーターにて、3階から4階に移動します。",
      // audioText: "正面エレベーターで3階から4階へ移動します。",
      audioFile: A02,
      backgroundImages: [img03]
    },
    {
      id: "step3",
      title: "",
      description: "エレベータを出たら右に曲がり、突き当たりまで直進してください。",
      // audioText: "エレベーターを出たら右に曲がり、突き当たりまで直進してください。",
      audioFile: A03,
      backgroundImages: [img04, img05]
    },
    {
      id: "step4",
      title: "講堂前",
      description: "広い空間の校舎を一望できます。開放的な吹き抜けの空間が広がっています。",
      // audioText: "講堂前に到着しました。広い空間の校舎を一望できます。開放的な吹き抜けの空間が広がっています。",
      audioFile: A04,
      backgroundImages: [img06, img07]
    },
    {
      id: "step5",
      title: "",
      description: "来た道を戻り、分かれ道を左に曲がります。",
      // audioText: "来た道を戻り、分かれ道で右に曲がってください。",
      audioFile: A05,
      backgroundImages: [img08]
    },
    {
      id: "step6",
      title: "",
      description: "突き当たりまで直進し、その後左に曲がります。",
      // audioText: "突き当たりまで直進し、その後右に曲がります。",
      audioFile: A06,
      backgroundImages: [img09]
    },
    {
      id: "step7",
      title: "デルタビスタ",
      description: "函館の町を眺めることができます。夜には函館の美しい夜景を楽しむことができます。",
      // audioText: "デルタビスタに到着しました。裏夜景が感動ものです。夜には函館の美しい夜景を楽しむことができます。",
      audioFile: A07,
      backgroundImages: [img10, img11]
    },
    {
      id: "step8",
      title: "",
      description: "階段で4階から3階へ降ります。",
      // audioText: "階段で4階から3階へ降ります。",
      audioFile: A08,
      backgroundImages: [img12]
    },
    {
      id: "step9",
      title: "",
      description: "階段を降りた後を右に曲がり、さらに1階へ降ります。",
      // audioText: "階段を出たら右に曲がり、階段でさらに1階へ降ります。",
      audioFile: A09,
      backgroundImages: [img13, img14]
    },
    {
      id: "step10",
      title: "",
      description: "1階についたら左に曲がります。",
      // audioText: "1階に着いたら右に曲がってください。",
      audioFile: A10,
      backgroundImages: [img15]
    },
    {
      id: "step11",
      title: "プレゼンテーションベイ",
      description: "下から見た吹き抜けの校舎を見渡せます。",
      // audioText: "プレゼンテーションベイに到着しました。下から見た吹き抜けの校舎を一望できます。",
      audioFile: A11,
      backgroundImages: [img16, img17]
    },
    {
      id: "step12",
      title: "",
      description: "突き当たりまで、まっすぐ進みます。",
      // audioText: "突き当たりまでまっすぐ進んでください。",
      audioFile: A12,
      backgroundImages: [img17]
    },
    {
      id: "step13",
      title: "1F正面玄関",
      description: "外から見た大学全体、そして函館市街が見えます。春には桜が咲き、秋には紅葉が色づきます。写真スポットとしても人気です。",
      // audioText: "1階正面玄関に到着しました。外から見た大学全体。桜、夜空、函館市街が見えます。写真スポットとしても人気です。",
      audioFile: A13,
      backgroundImages: [img18, img19, img20, img21]
    }
  ],
  building: [
    {
      id: "step1",
      title: "3F玄関",
      description: "スタートします。ここから建物見学コースが始まります。",
      // audioText: "3階玄関からスタートします。ここから建物見学コースが始まります。",
      audioFile: B01,
      backgroundImages: [img01, img02]
    },
    {
      id: "step2",
      title: "",
      description: "正面エレベーターにて、3階から4階に移動します。",
      // audioText: "正面エレベーターで3階から4階へ移動します。",
      audioFile: B02,
      backgroundImages: [img03]
    },
    {
      id: "step3",
      title: "",
      description: "エレベーターを降りたら左に曲がり、分かれ道でさらに左に曲がります。",
      // audioText: "エレベーターを出たら左に曲がり、分かれ道でさらに左に曲がってください。",
      audioFile: B03,
      backgroundImages: [img22]
    },
    {
      id: "step4",
      title: "493～495教室",
      description: "ガラス張りの壁が開放感をもたらしています。現代的な教室デザインです。",
      // audioText: "493から495教室に到着しました。ガラス張りの壁が開放感を演出しています。現代的な教室デザインです。",
      audioFile: B04,
      backgroundImages: [img23]
    },
    {
      id: "step5",
      title: "",
      description: "突きあたりを左に曲がります",
      // audioText: "突きあたりを右に曲がってください。",
      audioFile: B05,
      backgroundImages: [img24]
    },
    {
      id: "step6",
      title: "途中通路",
      description: "3階全体を上から見下ろせる、建物の構造を体感できるポイントです。",
      // audioText: "途中通路です。3階全体を上から見下ろせます。建物の構造を体感できるポイントです。",
      audioFile: B06,
      backgroundImages: [img25, img26]
    },
    {
      id: "step7",
      title: "",
      description: "突き当たりまでまっすぐ進みます。",
      // audioText: "突き当たりまでまっすぐ進んでください。",
      audioFile: B07,
      backgroundImages: [img24]
    },
    {
      id: "step8",
      title: "デルタビスタ",
      description: "講堂前とは違った角度から校舎を一望できます。昼間は広大なキャンパスを見渡せます。",
      // audioText: "デルタビスタに到着しました。違った角度から校舎を一望できます。昼間は広大なキャンパスを見渡せます。",
      audioFile: B08,
      backgroundImages: [img10, img11]
    },
    {
      id: "step9",
      title: "",
      description: "デルタビスタ入り口にて、右に曲がる通路に入ります。",
      // audioText: "振り返って、右に曲がる通路に入ってください。",
      audioFile: B09,
      backgroundImages: [img27]
    },
    {
      id: "step10",
      title: "途中通路",
      description: "階段状の吹き抜けの校舎を上から体感できます。",
      // audioText: "階段状の吹き抜けの校舎を上から体感できます。建築の美しさを感じられます。",
      audioFile: B10,
      backgroundImages: [img28]
    },
    {
      id: "step11",
      title: "",
      description: "突き当たりを右に曲がります。",
      // audioText: "右に曲がってください。",
      audioFile: B11,
      backgroundImages: [img29]
    },
    {
      id: "step12",
      title: "",
      description: "講堂前エレベーターにて、4階から1階へ移動します。",
      // audioText: "食堂前エレベーターで4階から1階へ移動します。",
      audioFile: B12,
      backgroundImages: [img27]
    },
    {
      id: "step13",
      title: "",
      description: "エレベーターを降りたら、右に曲がります。",
      // audioText: "エレベーターを出た先を右に曲がってください。",
      audioFile: B13,
      backgroundImages: [img18]
    },
    {
      id: "step14",
      title: "プレゼンテーションベイ",
      description: "古代ギリシャの劇場を感じられるスペースです。階段状の座席が特徴的です。",
      // audioText: "プレゼンテーションベイに到着しました。古代ギリシャの劇場のようなスペースです。階段状の座席が特徴的です。",
      audioFile: B14,
      backgroundImages: [img16,img31]
    },
    {
      id: "step15",
      title: "",
      description: "来た道を戻ります。",
      // audioText: "来た道を戻ってください。",
      audioFile: B15,
      backgroundImages: [img17]
    },
    {
      id: "step16",
      title: "1F正面玄関",
      description: "外から見た大学全体が見れます。写真撮影スポットとしても人気です。夜には大学全体の明かりがガラス越しに光ります。",
      // audioText: "1階正面玄関に到着しました。外から見た大学全体。写真撮影に最適なスポットです。",
      audioFile: B16,
      backgroundImages: [img18, img19, img20, img21]
    }
  ],
  introduction: [
    {
      id: "step1",
      title: "3F玄関",
      description: "スタートします。ここから学校紹介コースが始まります。",
      // audioText: "3階玄関からスタートします。ここから学校紹介コースが始まります。",
      audioFile: C01,
      backgroundImages: [img01, img02]
    },
    {
      id: "step2",
      title: "情報ライブラリ",
      description: "図書室で本が借りられます。学習スペースとして利用されています。",
      // audioText: "左手に見えますのが、情報ライブラリです。図書室で本が借りられます。学習スペースも充実しています。",
      audioFile: C02,
      backgroundImages: [img43, img32]
    },
    {
      id: "step3",
      title: "",
      description: "反対側まで、まっすぐ進みます",
      // audioText: "まっすぐ進んでください。",
      audioFile: C03,
      backgroundImages: [img33]
    },
    {
      id: "step4",
      title: "体育館",
      description: "運動サークルはここで活動しています。バスケやバレーを始めとした様々な競技が行われます。",
      //audioText: "左手に見えますのが、体育館です。運動サークルはここで活動しています。バスケやバレーなど様々な競技が可能です。",
      audioFile: C04,
      backgroundImages: [img34, img35]
    },
    {
      id: "step5",
      title: "",
      description: "まっすぐ進み、突き当たりの階段を下ります。",
      // audioText: "まっすぐ進み、突き当たりの階段を下りてください。",
      audioFile: C05,
      backgroundImages: [img36, img37]
    },
    {
      id: "step6",
      title: "研究棟入口",
      description: "大学院生はここで研究を行っています。最先端の研究設備が整っています。",
      // audioText: "研究棟入口に到着しました。大学院生はここで研究を行っています。最先端の研究設備が整っています。",
      audioFile: C06,
      backgroundImages: [img38, img39]
    },
    {
      id: "step7",
      title: "",
      description: "来た道を戻ります。",
      // audioText: "来た道を戻ってください。",
      audioFile: C07,
      backgroundImages: [img40]
    },
    {
      id: "step8",
      title: "",
      description: "階段を使って3階から4階へ上がります。",
      // audioText: "階段で3階から4階へ上がります。",
      audioFile: C08,
      backgroundImages: [img33]
    },
    {
      id: "step9",
      title: "",
      description: "出た先を右に曲がり、分かれ道でさらに右に曲がります。",
      // audioText: "階段を出た先を右に曲がり、分かれ道で右に曲がってください。",
      audioFile: C09,
      backgroundImages: [img41]
    },
    {
      id: "step10",
      title: "495～493教室",
      description: "英語の授業が行われる教室です。ガラス張りで明るい室内が特徴です。",
      // audioText: "495から493教室に到着しました。英語の授業が行われる現代チックな教室です。ガラス張りで明るい雰囲気です。",
      audioFile: C10,
      backgroundImages: [img42]
    },
    {
      id: "step11",
      title: "",
      description: "突き当りまで直進します。",
      // audioText: "突き当りまで直進してください。",
      audioFile: C11,
      backgroundImages: [img42]
    },
    {
      id: "step12",
      title: "教務室",
      description: "奨学金や落とし物などはこちらで取り扱います。学生生活のサポートを行っています。",
      // audioText: "教務室です。奨学金や落とし物などはここへ。学生生活のサポートを行っています。",
      audioFile: C12,
      backgroundImages: [img44, img45]
    },
    {
      id: "step13",
      title: "",
      description: "階段で4階から3階に降ります。",
      // audioText: "階段で4階から3階へ降ります。",
      audioFile: C13,
      backgroundImages: [img02]
    },
    {
      id: "step14",
      title: "",
      description: "そのまま直進し、階段で3階から2階へ降ります。",
      // audioText: "そのまま直進してください。",
      audioFile: C14,
      backgroundImages: [img02]
    },
    {
      id: "step15",
      title: "購買前",
      description: "飲み物や文房具などが購入できます。",
      // audioText: "購買前に到着しました。コンビニのような場所です。飲み物や文房具などが購入できます。",
      audioFile: C15,
      backgroundImages: [img46]
    },
    {
      id: "step16",
      title: "",
      description: "階段で2階から1階に降ります。",
      // audioText: "階段で2階から1階へ降ります。",
      audioFile: C16,
      backgroundImages: [img46]
    },
    {
      id: "step17",
      title: "食堂前",
      description: "学生だけでなく、一般の方も食事を食べることができます。おいしいメニューが揃っています。",
      // audioText: "食堂前です。学生だけでなく、一般の人も食事を食べられます。リーズナブルで美味しいメニューが揃っています。",
      audioFile: C17,
      backgroundImages: [img47, img48]
    },
    {
      id: "step18",
      title: "1F正面玄関",
      description: "写真でも有名な大学全体の外観になります。",
      // audioText: "1階正面玄関に到着しました。写真でも有名な大学全体の外観。桜の季節は特に美しいです。",
      audioFile: C18,
      backgroundImages: [img18, img19, img20, img21]
    }
  ],
  "dog-walk": [
    {
      id: "step1",
      title: "3F玄関",
      description: "スタートします。ここから犬の散歩コースが始まります。",
      // audioText: "3階玄関からスタートします。ここから犬の散歩コースが始まります。",
      audioFile: D01,
      backgroundImages: [img01]
    },
    {
      id: "step2",
      title: "",
      description: "右に曲がり、まっすぐ直進します。",
      // audioText: "右に曲がり、直進してください。",
      audioFile: D02,
      backgroundImages: [img49]
    },
    {
      id: "step3",
      title: "駐車場裏",
      description: "広大な山々を感じられます。春はきれなボタンツツジが咲きます。",
      // audioText: "駐車場裏に到着しました。広大な山々を感じられます。春はきれいなボタンツツジが咲きます。",
      audioFile: D03,
      backgroundImages: [img50,img51]
    },
    {
      id: "step4",
      title: "",
      description: "大学校舎を目印に、左に曲がります。",
      // audioText: "突き当たりを左に曲がってください。",
      audioFile: D04,
      backgroundImages: [img52]
    },
    {
      id: "step5",
      title: "",
      description: "突き当たりまでまっすぐ直進します。",
      // audioText: "突き当たりを左に曲がってください。",
      audioFile: D05,
      backgroundImages: [img52]
    },
    {
      id: "step6",
      title: "研究棟裏",
      description: "人が少なくマイナー散歩コースです。秋には紅葉が色づきます。",
      // audioText: "研究棟裏です。人が少なくマイナー散歩コースです。秋は紅葉がきれいです。",
      audioFile: D06,
      backgroundImages: [img53, img54]
    },
    {
      id: "step7",
      title: "",
      description: "しばらく道なりに進みます",
      // audioText: "しばらく道なりに進んでください。",
      audioFile: D07,
      backgroundImages: [img55]
    },
    {
      id: "step8",
      title: "",
      description: "分かれ道で左に曲がります",
      // audioText: "分かれ道で左に曲がってください。",
      audioFile: D08,
      backgroundImages: [img56]
    },
    {
      id: "step9",
      title: "正面グラウンド",
      description: "広大な草原が広がり、ここで運動することができます。",
      // audioText: "正面グラウンドに到着しました。広大な草原。運動もできます。天気の良い日は気持ちの良い場所です。",
      audioFile: D09,
      backgroundImages: [img57]
    },
    {
      id: "step10",
      title: "",
      description: "そのまままっすぐ進みます",
      // audioText: "そのまままっすぐ進んでください。",
      audioFile: D10,
      backgroundImages: [img57]
    },
    {
      id: "step11",
      title: "バス停前並木道",
      description: "春は桜が咲き、秋は紅葉が色づきます。四季折々の美しさを楽しめる散歩道です。",
      // audioText: "バス停前並木道に到着しました。春は桜、秋は紅葉が見られます。四季折々の美しさを楽しめる散歩道です。",
      audioFile: D11,
      backgroundImages: [img58, img59]
    }
  ],
  light: [
    {
      id: "step1",
      title: "3F玄関",
      description: "スタートします。ここからゆったり散歩コースが始まります。",
      // audioText: "3階玄関からスタートします。ここから負担軽めコースが始まります。",
      audioFile: E01,
      backgroundImages: [img01, img02]
    },
    {
      id: "step2",
      title: "ミュージアム",
      description: "大学の催し物はこちらで行われることがあります。展示やイベントをチェックしてみましょう。",
      // audioText: "右手に見えますのが、ミュージアムです。催し物が行われることがあります。展示やイベントをチェックしてみましょう。",
      audioFile: E02,
      backgroundImages: [img60]
    },
    {
      id: "step3",
      title: "",
      description: "正面エレベーターにて3階から4階に移動します。",
      // audioText: "正面エレベーターで3階から4階へ移動します。",
      audioFile: E03,
      backgroundImages: [img03]
    },
    {
      id: "step4",
      title: "",
      description: "エレベーターを降りたら右に曲がり、突き当りまでまっすぐ進みます。",
      // audioText: "エレベーターを出たら右に曲がり、突き当りまで直進してください。",
      audioFile: E04,
      backgroundImages: [img04, img05]
    },
    {
      id: "step5",
      title: "講堂前",
      description: "広大な校舎の中を上から一望できます。吹き抜けの開放感を楽します。",
      // audioText: "講堂前に到着しました。広大な校舎の中を上から一望できます。吹き抜けの開放感を楽しめます。",
      audioFile: E05,
      backgroundImages: [img06, img07]
    },
    {
      id: "step6",
      title: "",
      description: "講堂前エレベーターにて4階から1階に移動します。",
      // audioText: "エレベーターで4階から1階へ移動します。",
      audioFile: E06,
      backgroundImages: [img29]
    },
    {
      id: "step7",
      title: "1F正面玄関",
      description: "外から見た大学全体が見れます。写真撮影スポットとしても人気です。",
      // audioText: "1階正面玄関に到着しました。外から見た大学全体。写真撮影に最適なスポットです。",
      audioFile: E07,
      backgroundImages: [img18, img19, img20, img21]
    },
    {
      id: "step8",
      title: "",
      description: "道なりに進み、分かれ道を左に曲がります。",
      // audioText: "道なりを右に曲がってください。",
      audioFile: E08,
      backgroundImages: [img20]
    },
    {
      id: "step9",
      title: "バス停前並木道",
      description: "春は桜が咲き、秋は紅葉が色づきます。ゆったりとした時間を過ごせます。",
      // audioText: "バス停前並木道に到着しました。春は桜、秋は紅葉が見られます。ゆったりとした時間を過ごせます。",
      audioFile: E09,
      backgroundImages: [img58, img59]
    }
  ]
};

export function TourGuide({ routeId, onBackgroundChange }: TourGuideProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPhotoViewMode, setIsPhotoViewMode] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false); // Renamed from isSpeaking for clarity
  const audioRef = useRef<HTMLAudioElement | null>(null); // Uncommented
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const steps = tourSteps[routeId] || [];
  const currentStep = steps[currentStepIndex];

  // Function to stop all audio playback (both file and speech synthesis)
  const stopAllAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    }
  };

  // Function to play audio, prioritizing audioFile, then falling back to description via TTS
  const playCurrentStepAudio = () => {
    stopAllAudio(); // Stop any currently playing audio before starting new one

    if (!currentStep) return;

    if (currentStep.audioFile) {
      // Play pre-recorded audio file
      if (!audioRef.current) {
        audioRef.current = new Audio(currentStep.audioFile);
      } else {
        audioRef.current.src = currentStep.audioFile;
      }
      audioRef.current.play().then(() => {
        setIsPlayingAudio(true);
      }).catch(error => {
        console.error("Error playing audio file:", error);
        // Fallback to TTS if audio file fails to play
        playDescriptionTTS(currentStep.description);
      });
      audioRef.current.onended = () => setIsPlayingAudio(false);
    } else if (currentStep.description) {
      // Fallback to text-to-speech if no audioFile
      playDescriptionTTS(currentStep.description);
    }
  };

  // Function specifically for Text-to-Speech
  const playDescriptionTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.9;
      utterance.onstart = () => setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };


  const triggerRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples(prev => [...prev, { id, x, y }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 700);
  };

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClickSound();
    stopAllAudio(); // Stop audio when navigating
    triggerRipple(e);
    if (currentStepIndex < steps.length - 1) {
      setTimeout(() => setCurrentStepIndex(currentStepIndex + 1), 200);
    }
  };

  const handlePrev = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClickSound();
    stopAllAudio(); // Stop audio when navigating
    triggerRipple(e);
    if (currentStepIndex > 0) {
      setTimeout(() => setCurrentStepIndex(currentStepIndex - 1), 200);
    }
  };

  const handleComplete = () => {
    playSuccessSound();
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { x: 0.5, y: 0.6 },
      colors: ['#60a5fa', '#a78bfa', '#ffffff', '#c084fc'],
      ticks: 120,
      scalar: 0.9
    });
  };

  // 現在表示すべき画像
  const activeImage = currentStep?.backgroundImages[currentImageIndex] || img00;

  useEffect(() => {
    if (currentStep) {
      // ステップが変わったら画像のインデックスをリセット
      setCurrentImageIndex(0);
      playCurrentStepAudio(); // Play audio for the new step
    }
    return () => {
      stopAllAudio(); // Clean up audio when component unmounts or step changes
    };
  }, [currentStepIndex, currentStep]); // Added currentStep to dependencies

  // スライドショーのロジック
  useEffect(() => {
    if (currentStep?.backgroundImages && currentStep.backgroundImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % currentStep.backgroundImages.length);
      }, 6000); // 6秒ごとに入れ替え
      return () => clearInterval(interval);
    }
  }, [currentStepIndex, currentStep]);

  // 表示画像が変わるたびに親コンポーネントの背景も更新
  useEffect(() => {
    if (activeImage) {
      onBackgroundChange(activeImage);
    }
  }, [activeImage, onBackgroundChange]);

  useEffect(() => {
    // 背景キラキラエフェクト
    const interval = setInterval(() => {
      const newSparkle = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100
      };
      setSparkles(prev => [...prev.slice(-8), newSparkle]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  return (
    <div className="min-h-full p-6 relative">
      <AnimatePresence initial={false}>
        <motion.div
          key={activeImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: isPhotoViewMode ? 1 : 0.7 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${activeImage})` }}
        />
      </AnimatePresence>
      
      <div className={`absolute inset-0 bg-black/40 transition-opacity duration-1000 ${isPhotoViewMode ? 'opacity-0 pointer-events-none' : 'opacity-100'}`} />
      
      {/* 背景キラキラエフェクト */}
      {!isPhotoViewMode && sparkles.map(sparkle => (
        <motion.div
          key={sparkle.id}
          className="absolute w-1 h-1 bg-white rounded-full pointer-events-none z-0"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.5, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      ))}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-2xl mx-auto pt-8 relative z-10 w-full"
      >
        <AnimatePresence mode="wait">
        {!isPhotoViewMode ? (
          <motion.div
            key="guide-ui"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white text-sm">
              {currentStepIndex + 1} / {steps.length}
            </span>
            <span className="text-white text-sm">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              className="h-full bg-white/80"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {!showFeedback && (
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/50 backdrop-blur-md border border-white/30 rounded-3xl p-8 mb-6"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl border border-white/30">
              <Navigation className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-2">{currentStep.title}</h2>
              <p className="text-white/90">{currentStep.description}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                playClickSound();
                isPlayingAudio ? stopAllAudio() : playCurrentStepAudio();
              }}
              className={`flex-1 ${
                isPlayingAudio
                  ? "bg-red-500/30 border-red-400/50 hover:bg-red-500/40"
                  : "bg-white/10 border-white/30 hover:bg-white/20"
              } backdrop-blur-md border text-white py-3 px-6 rounded-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-2`}
            >
              {isPlayingAudio ? (
                <>
                  <VolumeX className="w-5 h-5" />
                  音声停止
                </>
              ) : (
                <>
                  <Volume2 className="w-5 h-5" />
                  音声を再生
                </>
              )}
            </button>

            <button
              onClick={() => {
                playClickSound();
                setIsPhotoViewMode(true);
              }}
              className="flex-1 bg-white/10 border-white/30 hover:bg-white/20 backdrop-blur-md border text-white py-3 px-6 rounded-xl active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <ImageIcon className="w-5 h-5" />
              写真を見る
            </button>
          </div>
        </motion.div>
        )}

        {currentStepIndex < steps.length - 1 ? (
          <div className="flex flex-col gap-3">
            <button
              onClick={handleNext}
              className="relative overflow-hidden w-full bg-white/10 backdrop-blur-md border border-white/30 text-white py-4 px-8 rounded-xl hover:bg-white/20 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
            >
              {ripples.map(r => (
                <span
                  key={r.id}
                  className="pointer-events-none absolute rounded-full bg-white/25"
                  style={{
                    left: r.x,
                    top: r.y,
                    width: 8,
                    height: 8,
                    transform: "translate(-50%, -50%)",
                    animation: "ripple-expand 0.65s ease-out forwards"
                  }}
                />
              ))}
              次のスポットへ
              <ArrowRight className="w-5 h-5" />
            </button>
            {currentStepIndex > 0 && (
              <button
                onClick={handlePrev}
                className="relative overflow-hidden w-full bg-white/5 backdrop-blur-md border border-white/15 text-white/70 py-3 px-8 rounded-xl hover:bg-white/10 hover:text-white/90 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
              >
                {ripples.map(r => (
                  <span
                    key={r.id}
                    className="pointer-events-none absolute rounded-full bg-white/15"
                    style={{
                      left: r.x,
                      top: r.y,
                      width: 8,
                      height: 8,
                      transform: "translate(-50%, -50%)",
                      animation: "ripple-expand 0.65s ease-out forwards"
                    }}
                  />
                ))}
                <ArrowLeft className="w-4 h-4" />
                ひとつ前のスポットに戻る
              </button>
            )}
          </div>
        ) : !showFeedback ? (
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-block mb-4"
              onAnimationComplete={handleComplete}
            >
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full border border-white/30">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>
            </motion.div>
            <h3 className="text-white mb-2">ツアー完了!</h3>
            <p className="text-white/90 mb-6">
              ご利用ありがとうございました
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  playClickSound();
                  setShowFeedback(true);
                }}
                className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 active:scale-95 text-white py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 font-bold shadow-lg"
              >
                フィードバックを入力する
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  setTimeout(() => window.location.reload(), 200);
                }}
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 py-3 px-8 rounded-xl transition-all text-sm"
              >
                タイトルに戻る
              </button>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center bg-black/40 backdrop-blur-md border border-white/20 p-8 rounded-3xl"
          >
            <h3 className="text-white mb-6">音声ガイドはいかがでしたか？</h3>
            
            <div className="flex justify-center gap-2 mb-10">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition-transform active:scale-90 p-1"
                >
                  <Star
                    className={`w-12 h-12 transition-all duration-200 ${
                      (hoverRating || rating) >= star
                        ? "fill-yellow-400 text-yellow-400 scale-110"
                        : "text-white/30"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  playClickSound();
                  // 記録のシミュレーション
                  console.log(`[Feedback Received] Route: ${routeId}, Rating: ${rating}/5`);
                  alert(`貴重なご意見ありがとうございます！評価「星${rating}」を送信しました。`);
                  setTimeout(() => window.location.reload(), 200);
                }}
                disabled={rating === 0}
                className={`w-full py-4 rounded-xl transition-all duration-300 font-bold ${
                  rating > 0 
                    ? "bg-blue-500 text-white shadow-lg shadow-blue-500/40 hover:bg-blue-600 active:scale-95" 
                    : "bg-white/10 text-white/30 cursor-not-allowed"
                }`}
              >
                送信
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  setTimeout(() => window.location.reload(), 200);
                }}
                className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 py-3 rounded-xl transition-all text-sm"
              >
                タイトルに戻る
              </button>
            </div>
          </motion.div>
        )}
          </motion.div>
        ) : (
          <motion.div
            key="photo-ui"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-end justify-center p-12 pointer-events-none"
          >
            <button
              onClick={() => setIsPhotoViewMode(false)}
              className="pointer-events-auto bg-black/40 backdrop-blur-md border border-white/30 text-white py-4 px-10 rounded-full hover:bg-black/60 transition-all duration-300 flex items-center gap-2 active:scale-95 shadow-2xl"
            >
              <ArrowLeft className="w-5 h-5" />
              ガイドに戻る
            </button>
          </motion.div>
        )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
