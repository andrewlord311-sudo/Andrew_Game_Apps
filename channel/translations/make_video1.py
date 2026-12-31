"""Nugget 1 captions and listing text in Indonesian, Vietnamese and Hindi (22 Dec 2026). Machine translation by
Claude, NOT checked by a native speaker, published in Studio 22 Dec 2026. Timings come from the English file. usage: python3 make_video1.py"""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
en = open(os.path.join(here, '..', 'captions', 'video1.en-GB.srt'), encoding='utf-8').read().strip()
times = re.findall(r'^\d\d:.*-->.*$', en, re.M)
ID = """Selamat datang di Music Nuggets bersama Melody dan Barnaby!
Pernahkah kamu melihat musik dan bertanya-tanya apa arti semua garis dan titik itu?
Ayo kita cari tahu!
Hari ini kita akan belajar beberapa istilah musik.
Musik ditulis di atas lima garis seperti ini.
Hitung bersamaku!
Satu.
Dua.
Tiga.
Empat.
Lima.
Lima garis bersama-sama disebut paranada (stave).
Simbol melingkar di sebelahku ini disebut kunci (clef).
Ia memberi tahu kita seberapa tinggi atau rendah nada yang dimainkan.
Yang ini disebut kunci G (treble clef), dipakai untuk suara tinggi!
Dan kunci yang ini bentuknya beda sekali.
Dua titik dan satu lengkungan.
Itu kunci F (bass clef), untuk suara rendah!
Bulatan kecil bertongkat ini disebut not.
Ia duduk di paranada untuk menunjukkan suara mana yang dimainkan.
Not bisa duduk di garis, seperti yang ini,
atau di celah antara dua garis, yang kita sebut spasi.
Kadang-kadang not terlalu tinggi atau terlalu rendah untuk muat di paranada.
Kita beri ia garis kecil tambahan untuk berpijak. Namanya garis bantu.
Ayo kita sebutkan sekali lagi:
Paranada.
Kunci.
Not.
Garis dan spasi.
Garis bantu.
Hebat!
Sekarang giliranmu!
Buka permainan Name That Part, dan tunjukkan apa yang sudah kamu pelajari!
Sampai jumpa di Nugget berikutnya!"""
VI = """Chào mừng các bạn đến với Music Nuggets cùng Melody và Barnaby!
Bạn đã bao giờ nhìn bản nhạc và thắc mắc những dòng kẻ và chấm tròn ấy nghĩa là gì chưa?
Cùng tìm hiểu nhé!
Hôm nay chúng ta sẽ học vài từ trong âm nhạc.
Nhạc được viết trên năm dòng kẻ như thế này.
Đếm cùng mình nào!
Một.
Hai.
Ba.
Bốn.
Năm.
Năm dòng kẻ hợp lại gọi là khuông nhạc (stave).
Ký hiệu uốn lượn bên cạnh mình gọi là khóa nhạc (clef).
Nó cho ta biết cần chơi nốt cao hay thấp.
Đây là khóa Sol (treble clef), dùng cho âm cao!
Còn khóa này trông khác hẳn.
Hai dấu chấm và một nét cong.
Đó là khóa Fa (bass clef), dùng cho âm thấp!
Chấm tròn nhỏ có cái que này gọi là nốt nhạc.
Nốt nằm trên khuông nhạc để cho ta biết cần chơi âm nào.
Nốt có thể nằm trên dòng kẻ, như nốt này,
hoặc nằm giữa hai dòng kẻ, gọi là khe.
Đôi khi nốt nhạc quá cao hoặc quá thấp, không nằm vừa trong khuông.
Ta vẽ thêm một vạch nhỏ cho nốt đứng lên. Đó là dòng kẻ phụ.
Cùng nhắc lại một lần nữa nhé:
Khuông nhạc.
Khóa nhạc.
Nốt nhạc.
Dòng kẻ và khe.
Dòng kẻ phụ.
Giỏi lắm!
Bây giờ đến lượt bạn!
Hãy mở trò chơi Name That Part và thể hiện những gì bạn đã học nhé!
Hẹn gặp lại ở Nugget tiếp theo!"""
HI = """Melody और Barnaby के Music Nuggets में आपका स्वागत है!
क्या आपने कभी संगीत को देखकर सोचा है कि इन रेखाओं और बिंदुओं का क्या मतलब है?
चलिए पता करते हैं!
आज हम संगीत के कुछ नाम सीखेंगे।
संगीत इस तरह पाँच रेखाओं पर लिखा जाता है।
मेरे साथ गिनिए!
एक।
दो।
तीन।
चार।
पाँच।
इन पाँच रेखाओं को मिलाकर स्टेव (stave) कहते हैं।
मेरे पास वाले इस घुमावदार चिह्न को क्लेफ़ (clef) कहते हैं।
यह बताता है कि स्वर कितना ऊँचा या नीचा बजाना है।
इसे ट्रेबल क्लेफ़ कहते हैं, और यह ऊँचे स्वरों के लिए होता है!
और यह क्लेफ़ बिल्कुल अलग दिखता है।
दो बिंदु और एक घुमाव।
यह बेस क्लेफ़ है, नीचे स्वरों के लिए!
डंडी वाले इस छोटे गोले को नोट कहते हैं।
यह स्टेव पर बैठकर बताता है कि कौन-सा स्वर बजाना है।
नोट किसी रेखा पर बैठ सकता है, जैसे यह वाला,
या दो रेखाओं के बीच की जगह में, जिसे स्पेस कहते हैं।
कभी-कभी कोई नोट इतना ऊँचा या नीचा होता है कि स्टेव पर नहीं आता।
तब हम उसे खड़े होने के लिए एक छोटी-सी रेखा देते हैं। इसे लेजर लाइन कहते हैं।
चलिए इन्हें एक बार फिर बोलें:
स्टेव।
क्लेफ़।
नोट।
रेखा और स्पेस।
लेजर लाइन।
शाबाश!
अब आपकी बारी!
Name That Part गेम खोलिए और दिखाइए कि आपने क्या सीखा!
अगले Nugget में फिर मिलेंगे!"""
GAME = 'https://melodyandbarnaby.com/music/name_that_part.html'
STAMPS = ['0:00','0:16','0:30','0:42','0:53','1:08','1:20','1:30']
LIST = {
 'id': ('Indonesian', 'Istilah Musik: Paranada, Kunci, Not, Garis dan Spasi | Musik untuk Anak',
   'Belajar istilah musik tulis bersama Melody dan Barnaby: paranada, kunci G dan kunci F, not, garis, spasi, dan garis bantu. Pelajaran musik pertama yang singkat, pelan, dan ramah untuk anak.',
   'Video berbahasa Inggris dengan teks terjemahan bahasa Indonesia.',
   ['Selamat datang','Paranada: lima garis','Kunci G','Kunci F','Not, garis dan spasi','Garis bantu','Sebutkan sekali lagi','Mainkan permainannya'],
   'Berlatih dengan permainan gratis (dalam bahasa Inggris), tanpa daftar dan tanpa iklan:'),
 'vi': ('Vietnamese', 'Từ vựng âm nhạc: Khuông nhạc, Khóa, Nốt, Dòng và Khe | Nhạc cho bé',
   'Cùng Melody và Barnaby học tên các ký hiệu âm nhạc: khuông nhạc, khóa Sol và khóa Fa, nốt nhạc, dòng kẻ, khe và dòng kẻ phụ. Bài học nhạc đầu tiên ngắn gọn, chậm rãi và gần gũi cho trẻ em.',
   'Video nói tiếng Anh, có phụ đề tiếng Việt.',
   ['Chào mừng','Khuông nhạc: năm dòng kẻ','Khóa Sol','Khóa Fa','Nốt, dòng và khe','Dòng kẻ phụ','Nhắc lại lần nữa','Chơi trò chơi'],
   'Luyện tập với trò chơi miễn phí (bằng tiếng Anh), không cần đăng ký, không quảng cáo:'),
 'hi': ('Hindi', 'संगीत के नाम: स्टेव, क्लेफ़, नोट, रेखा और स्पेस | बच्चों के लिए संगीत',
   'Melody और Barnaby के साथ लिखे हुए संगीत के नाम सीखें: स्टेव, ट्रेबल क्लेफ़ और बेस क्लेफ़, नोट, रेखा, स्पेस और लेजर लाइन। बच्चों के लिए एक छोटा, धीमा और आसान पहला संगीत पाठ।',
   'वीडियो अंग्रेज़ी में है, हिन्दी सबटाइटल के साथ।',
   ['स्वागत','स्टेव: पाँच रेखाएँ','ट्रेबल क्लेफ़','बेस क्लेफ़','नोट, रेखा और स्पेस','लेजर लाइन','एक बार फिर','गेम खेलें'],
   'मुफ़्त गेम (अंग्रेज़ी में) से अभ्यास करें, बिना साइन-अप और बिना विज्ञापन:'),
}
md = ['# Nugget 1: titles and descriptions to paste into Studio', '',
      'Studio > Subtitles > video 1 > Add language. Paste title and description, then upload the matching .srt ("With timing").',
      '**Not checked by a native speaker.**', '']
for code, text in (('id', ID), ('vi', VI), ('hi', HI)):
    lines = text.split('\n')
    assert len(lines) == len(times), (code, len(lines), len(times))
    open(os.path.join(here, f'video1.{code}.srt'), 'w', encoding='utf-8').write('\n\n'.join(f'{i+1}\n{t}\n{l}' for i, (t, l) in enumerate(zip(times, lines))) + '\n')
    name, title, intro, note, chapters, game = LIST[code]
    assert len(title) <= 100, (code, len(title))
    desc = '\n'.join([intro, note, ''] + [f'{s} {c}' for s, c in zip(STAMPS, chapters)] + ['', game, GAME])
    md += [f'## {name}', '', '**Title**', '```', title, '```', '**Description**', '```', desc, '```', '']
open(os.path.join(here, 'video1_listing.md'), 'w', encoding='utf-8').write('\n'.join(md))
print('ok', len(times))
