# Roster Agent (mentah, belum diverifikasi)

Sumber: Prydwen.gg roster https://www.prydwen.gg/zenless/characters (halaman menyatakan "Last updated 04/December/2026", 66 entri).
Diambil 2026-12-05 lewat Playwright dari ikon rarity/atribut/spesialisasi pada kartu. Format: slug | nama | rarity | atribut | spesialisasi.

Catatan kualitas:
- Atribut `honest` (Ye Shunguang) dan `yi` (Yixuan) adalah nama berkas ikon, bukan nama atribut final. Verifikasi di sumber lain.
- Spesialisasi `armorer` (Claret, Sunbringer) dan `defence` = Defense. Spesialisasi `rupture` baru, tidak ada di Beginner Guide Prydwen (update Des 2024).
- `frost` (Miyabi) dan `ice` dipisah di ikon; `wind` dan `lumiflux` atribut baru. Verifikasi pemetaan ke atribut resmi.
- "The Storyteller" rarity `U` dan tanpa atribut: kemungkinan bukan Agent biasa.
- Jangan dipakai langsung ke `agents.json` sebelum diverifikasi silang dengan 1 sumber lain.

```
alice|Alice|S|physical|anomaly
anby-demara|Anby|A|electric|stun
anby-demara-soldier-0|Anby: Soldier 0|S|electric|attack
anton|Anton|A|electric|attack
aria|Aria|S|ether|anomaly
astra-yao|Astra Yao|S|ether|support
banyue|Banyue|S|fire|rupture
ben|Ben|A|fire|defence
billy-kid|Billy|A|physical|attack
billy-starlight|Billy - Starlight|S|physical|rupture
burnice|Burnice|S|fire|anomaly
caesar|Caesar|S|physical|defence
cissia|Cissia|S|electric|attack
claret|Claret|S|electric|armorer
corin|Corin|A|physical|attack
dialyn|Dialyn|S|physical|stun
ellen|Ellen|S|ice|attack
evelyn|Evelyn|S|fire|attack
grace-howard|Grace|S|electric|anomaly
harumasa|Harumasa|S|electric|attack
hugo|Hugo|S|ice|attack
jane-doe|Jane Doe|S|physical|anomaly
ju-fufu|Ju Fufu|S|fire|stun
kafka|Kafka|S|electric|anomaly
koleda|Koleda|S|fire|stun
lighter|Lighter|S|fire|stun
lucia|Lucia|S|ether|support
lucy|Lucy|A|fire|support
lycaon|Lycaon|S|ice|stun
manato|Manato|A|fire|rupture
miyabi|Miyabi|S|frost|anomaly
nangong-yu|Nangong Yu|S|ether|stun
nekomata|Nekomata|S|physical|attack
nicole-demara|Nicole|A|ether|support
norma|Norma|S|fire|stun
orphie-and-magus|Orphie & Magus|S|fire|attack
pan-yinhu|Pan Yinhu|A|physical|defence
phoenix|Phoenix|S|fire|anomaly
piper|Piper|A|physical|anomaly
promeia|Promeia|S|ice|anomaly
pulchra|Pulchra|A|physical|stun
pyrois|Pyrois|S|ether|attack
qingyi|Qingyi|S|electric|stun
remielle|Remielle|S|lumiflux|anomaly
rina|Rina|S|electric|support
robin|Robin|S|ether|defence
roxy|Roxy|S|wind|stun
seed|Seed|S|electric|attack
seth|Seth|A|electric|defence
severian|Severian|S|wind|attack
sigrid|Sigrid|S|ice|attack
soldier-11|Soldier 11|S|fire|attack
soukaku|Soukaku|A|ice|support
sunbringer|Sunbringer|S|fire|armorer
sunna|Sunna|S|physical|support
the-storyteller|The Storyteller|U||
trigger|Trigger|S|electric|stun
velina|Velina|S|wind|anomaly
vivian|Vivian|S|ether|anomaly
yanagi|Yanagi|S|electric|anomaly
ye-shunguang|Ye Shunguang|S|honest|attack
yidhari|Yidhari|S|ice|rupture
yixuan|Yixuan|S|yi|rupture
ukinami-yuzuha|Yuzuha|S|physical|support
zhao|Zhao|S|ice|defence
zhu-yuan|Zhu Yuan|S|ether|attack
```

## Verifikasi silang (Game8, 2026-12-05)

Sumber: https://game8.co/games/Zenless-Zone-Zero/archives/435684 (updated 2 Des 2026).
- Versi game saat ini: **3.4** (Fase 1: Sunbringer, Robin; Fase 2: Kafka, Alice). Versi 3.5 diumumkan membawa Cecilia dan Hugie.
- Atribut resmi menurut Game8: Physical, Ice, Ether, Fire, Electric, Wind, Lumiflux. Jadi `frost` (Miyabi) kemungkinan Ice, dan `honest`/`yi` adalah nama berkas ikon yang masih harus dipetakan (kemungkinan Ye Shunguang dan Yixuan memakai atribut yang dipetakan ke salah satu dari tujuh di atas; cek halaman detail).
- Spesialisasi resmi: Attack, Stun, Support, Anomaly, Defense, **Rupture**, **Armorer**. (Konfirmasi Rupture dan Armorer.)
- Tipe serangan: Strike, Slash, Pierce.
- Jumlah: Game8 menulis 63 (judul) / 64 item; Prydwen 66 entri. Selisih kemungkinan karena Prydwen menghitung varian (Anby: Soldier 0, Billy - Starlight) dan entri khusus (The Storyteller). Tentukan aturan penghitungan saat membuat `agents.json`.
- Faksi (Game8): Cunning Hares, Victoria Housekeeping Co., Belobog Heavy Industries, Hollow Special Operations Section 6, Obol Squad, Silver Squad, Public Security (Criminal Investigation Special Response Team, Metropolitan Order Division), Sons of Calydon, Stars of Lyra, Mockingbird, Yunkui Summit, Spook Shack, Krampus Compliance Authority, Flint Workshop, Roscaelifer (Airspace Patrol Dept, External Strategy Dept), Covenant of Dayat, Phaethon, Angels of Delusion.
- Kafka: ditandai Prydwen dengan label "HSR" (kolaborasi); belum rilis reguler di 3.4 menurut Game8 (event coba).
