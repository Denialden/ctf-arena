// Add, edit or delete challenges here. Each challenge sits between { and },
// and every challenge except the last needs a comma after the closing }.
//
// NEVER write the real flag in this file. Put its SHA-256 hash in flagHash.
// To make the hash, run this in a terminal (Kali/Linux):
//   printf '%s' 'flag{your_secret_flag}' | sha256sum
// Copy the long code it prints (without the dash) into flagHash.
window.CHALLENGES = [
  {
    id: "welcome",                    // unique, no spaces
    title: "Welcome",
    category: "Crypto",               // Web, Crypto, Forensics, Reverse, Pwn, OSINT, Misc
    points: 50,
    desc: "Download the file. The flag is hidden inside it. It is not in plain sight, so you will need to decode it.",
    file: "files/welcome.txt",        // optional: file you uploaded to the files folder
    link: "",                         // optional: https:// link to a web challenge
    flagHash: "011b3badecb147ffd2ce24ab99fc96e082a7897ff681039e0642b03f3dc12d20"
  }
];
