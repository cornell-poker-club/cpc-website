// Article text and publication dates are from Squarespace except the corrected WSOP event date.
import { readFileSync } from 'node:fs';

export const recaps = [
  {
    "title": "The 2024–25 CPC Season Recap",
    "slug": "season-recap-2024-2025",
    "author": "Ian Yang",
    "date": "2025-07-04",
    "textSha256": "836e28efa4f8f004189bbd71b2f7de1b0f18f53a779468c15a691d63220faf9a",
    "images": [
      {
        "src": "/assets/recaps/season-recap-2024-2025/01.webp",
        "sha256": "bdc3eac68a6a76081922e4f079ae8191bb4b7f91e42a83ba00115b4e18e8d92b"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/02.webp",
        "sha256": "e4f4bab23dd5202b08d430bbba3786f70fd7691020605f9ad7429fd2798b01fd"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/03.webp",
        "sha256": "d87f3a7ed77728ee915b099e208ef46bcf10bc5a524d8c8cdc97231d3495ff66"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/04.webp",
        "sha256": "f4dba4c98fe2e0c0eb72ae17ed59d8d06b4e0a139c47f7951740ccec70349a96"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/05.webp",
        "sha256": "7f0526d01744cb7e523556cef1ef46b15e6f7de94c437de11cf1c44318125cd2"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/06.webp",
        "sha256": "6daa9e5860129b485825fe98f958cff95150aba6f539e6dc2777040e7b26970d"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/07.webp",
        "sha256": "223e6ea5c2cc9161c99f92aef0ba0edbb0123ba8ef8d4bbb58e13e284a528473"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/08.webp",
        "sha256": "92b760e5151024f17f7eadb9c57368b22b07e8bef2e27d1a3f27c7b445d5ce2b"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/09.webp",
        "sha256": "6b9ea98682d921bdea8131a2619e74cf612af545ebdf2a934b506dc2e0d781dc"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/10.webp",
        "sha256": "840b407b799aa1ab3ae9f6f9b82765dc90c039ba394381dd2db74c2a58511fb3"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/11.webp",
        "sha256": "97ddd8da1232a3ea78de39f5f1d164d280fa6f141d1186b6bbb2f0c13df2536c"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/12.webp",
        "sha256": "de01e297c7ebda980841783ea8e15862bb670c30b60a33061c85078454b28451"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/13.webp",
        "sha256": "3cce282d527f4e53b3c4f78753a2bc4b0639a424758a356f7c7ccfffc9f18f51"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/14.webp",
        "sha256": "9cb3bce735315f947c27d1cbbf87df9956b4cfd35747adb9bacdf8ad9d797868"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/15.webp",
        "sha256": "da9946f65801c491bc6e8d42d40fe30d560659b277693ed60df50f0e0615d745"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/16.webp",
        "sha256": "b4319b76da5a7afef1564e3846ef49db9a6c89d3dded0dbc1f34f6064c6ccd23"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/17.webp",
        "sha256": "b6d74dfe80333e7e1433fb397438413f118f530c80fb4bff80bead78c121c79f"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/18.webp",
        "sha256": "92cff5eef798bce40665a97887d2aa2952fe425652ed817dd43286833c908aa3"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/19.webp",
        "sha256": "e4d237d8918afff300967bfa14be11bba8ed0f2b0cb35800b8cbb112ca9efc02"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/20.webp",
        "sha256": "9ed7a74b0a1ba986839fcf8dec1a58e0fc34526ba16765ed31ce3343344b42ca"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/21.webp",
        "sha256": "05b921e7573e54317163b479d3d3977bd188839866d517c733acb61dc8f0aded"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/22.webp",
        "sha256": "4d5f47eac597a208c49ba62e7f2f8eb8466231658462741d38463a405d20f166"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/23.webp",
        "sha256": "b2da9a4a240541d62a29a2b128f811a07c155b2030f309922cc3a9ac620e50dd"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/24.webp",
        "sha256": "6e0943a821476847b0d01e0d0af167d166ebc30e03254010b45377e46c6de656"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/25.webp",
        "sha256": "6c3ee333d4852cd27527b3096ef97523bd176ffc765341e542b68c1b44621c78"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/26.webp",
        "sha256": "5a4cc579ce908a8752dd1eb1416e95829222cafd1037afee3025cf40d51701a6"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/27.webp",
        "sha256": "908fea2d404c77279e76b3fb5f1862c71e40947f97d50af46e85e5c6ee9114e6"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/28.webp",
        "sha256": "c9f9d36566dae947c0bfdb4d4809ecedeb36f9c635145cb6168bf475e8ec4c43"
      },
      {
        "src": "/assets/recaps/season-recap-2024-2025/29.webp",
        "sha256": "4286519677fa967ce9523c3e3bdd9ffc75942e836ea69797354d0687b2b23418"
      }
    ]
  },
  {
    "title": "2025 Susquehanna High Roller!",
    "slug": "cornell-sig-high-roller-2025",
    "author": "Ian Yang",
    "date": "2025-04-24",
    "textSha256": "1288c52629684ab1754c1e6d51f757fe60ad2038444f90d9be610cd5b0c20723",
    "images": [
      {
        "src": "/assets/recaps/cornell-sig-high-roller-2025/01.webp",
        "sha256": "39b5aaff89caa8469123f73e886ec14882802d7eb6ab266d994d9dc8b715ede2"
      },
      {
        "src": "/assets/recaps/cornell-sig-high-roller-2025/02.webp",
        "sha256": "7d27079582aecc1c87c66362e38226a742ff58c58b813c8a9e5820e30b679a30"
      },
      {
        "src": "/assets/recaps/cornell-sig-high-roller-2025/03.webp",
        "sha256": "88c6ac047392a4d61ce7ed7b85edbe79c25d0493132af4da187f9ef1981a14ea"
      }
    ]
  },
  {
    "title": "The FIRST EVER Chess x Poker Tournament!",
    "slug": "chessxpoker",
    "author": "Kimmy Liu",
    "date": "2024-06-23",
    "textSha256": "5b64db0d4fe7b7598ce67eb8e7bd9be6943fa53dff14361acce399622dcc7d28",
    "images": [
      {
        "src": "/assets/recaps/chessxpoker/01.webp",
        "sha256": "6c51e0aa935006521f26b92626d738c83216e6f76718e354a856b61d7f73c56c"
      },
      {
        "src": "/assets/recaps/chessxpoker/02.webp",
        "sha256": "6719d44d56962db6b2cdc5234d1a24b77b680225994295c890e35c54eb1863b0"
      },
      {
        "src": "/assets/recaps/chessxpoker/03.webp",
        "sha256": "b23050d0fce6cbdb3363cd0f455269608ed9870ed62c1d7552e40357f46b592c"
      },
      {
        "src": "/assets/recaps/chessxpoker/04.webp",
        "sha256": "ab59757752c7c74a80bf8b56e97c01ec80a3473794ea13829c6a375122b88d08"
      },
      {
        "src": "/assets/recaps/chessxpoker/05.webp",
        "sha256": "aed153ea742512c440b42d3e4d8c0719338aa135e328d7380187f530966ed2c8"
      },
      {
        "src": "/assets/recaps/chessxpoker/06.webp",
        "sha256": "bf8c5be4adc9734f84b387fec90ab2feef58a54dafbc012e3b089a03fa548f5c"
      },
      {
        "src": "/assets/recaps/chessxpoker/07.webp",
        "sha256": "c2c1d72f838a22cd5e4b9a036ff9968e0761f671651a21e66b863e911ebde92b"
      },
      {
        "src": "/assets/recaps/chessxpoker/08.webp",
        "sha256": "a311f3f0e935659abbf1cf5f7a67b74c4a5c15238864d8e7250e7bd2b3897819"
      },
      {
        "src": "/assets/recaps/chessxpoker/09.webp",
        "sha256": "b14f22175b5179d0d774d46f12abffa695736ac2f4e7e739db430e3d25347d8f"
      },
      {
        "src": "/assets/recaps/chessxpoker/10.webp",
        "sha256": "9242379b3d766c57825aafc1d87f3a7da8a38ab4836f69f0bb918f81039f0382"
      },
      {
        "src": "/assets/recaps/chessxpoker/11.webp",
        "sha256": "601385f89bc7a89cee7c2e7e89c0d5cb523b559f77df25bce55ed8dbad776786"
      }
    ]
  },
  {
    "title": "Cornell World Series of Poker!",
    "slug": "cornell-wsop-2024",
    "author": "Kimmy Liu",
    "date": "2024-03-16",
    "dateKind": "event",
    "textSha256": "f70c9b56d6e59421816bda326583e5898a5bae09cda9acf6f2bdeb2d6ae581fa",
    "images": [
      {
        "src": "/assets/recaps/cornell-wsop-2024/01.webp",
        "sha256": "0590e6d0bc9d72435c3234c0b1e08890daa18520034521a0e764f282af7fc24a"
      },
      {
        "src": "/assets/recaps/cornell-wsop-2024/02.webp",
        "sha256": "c3895e50e8ebf81ed0cad51d9836c7f23391fa17baad2b82e4390e504cd4fce6"
      },
      {
        "src": "/assets/recaps/cornell-wsop-2024/03.webp",
        "sha256": "8e0377b72af763bda967a7bec597d230cecc48628e7535a65b3dc66ba6f20aa8"
      },
      {
        "src": "/assets/recaps/cornell-wsop-2024/04.webp",
        "sha256": "c5336f8a751a44058a13dbec27a53430c90fc7ca42b748a6b32b7e44c30b0516"
      },
      {
        "src": "/assets/recaps/cornell-wsop-2024/05.webp",
        "sha256": "a5dade168aead855bc56dfc1260ad41e7640c10760ac4135d3825a1f4b38402c"
      },
      {
        "src": "/assets/recaps/cornell-wsop-2024/06.webp",
        "sha256": "270c58fab1bd31472a486517487344399ac2d36f5543c1733d8c576e5f66ab0b"
      },
      {
        "src": "/assets/recaps/cornell-wsop-2024/07.webp",
        "sha256": "9c8cf5589ef553d7ebf45c1a4fa209ed096fb5438b9f624f26762e2823246d5e"
      }
    ]
  }
];

export const recapBody = recap => readFileSync(new URL('./recaps/' + recap.slug + '.html', import.meta.url), 'utf8');
