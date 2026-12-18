# 온새미로 차계부 (휴대폰 앱)

휴대폰에 설치해 쓰는 자동차 가계부입니다. 모든 기록과 사진은 **휴대폰 안에만** 저장되고, 이 저장소에는 앱 프로그램만 있습니다. 요금이 드는 서비스는 쓰지 않습니다.

- 사진 글자 읽기: [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) PP-OCRv5 한국어 모델(Apache-2.0)을 [ONNX Runtime Web](https://github.com/microsoft/onnxruntime)(MIT)으로 `ocr/` 폴더에서 휴대폰 안에서 실행합니다. 모델 파일 출처: npm `pdfmarkdown-ppocrv5-models`(글자 줄 찾기), `@deepailab/ocr-recognizer-ko`(한국어 글자 읽기).
- 호스팅: GitHub Pages (무료)

## 새 버전 올리는 법
1. 바꾼 파일을 올립니다.
2. `sw.js` 맨 위의 `VERSION` 숫자를 올립니다 (예: `1.1.0` → `1.1.1`).
3. 휴대폰에서 앱을 열면 위쪽에 "새 버전이 있어요"가 뜨고, [지금 업데이트]를 누르면 바뀝니다. 기록은 그대로 남습니다.

## 다른 분께 알려 주기
설치 안내 페이지: https://juseung-lee.github.io/chagyebu/install.html (QR 코드: `qr.png`)

## 주소 바로잡기 데이터
`addr/admin.json`: 전국 시도·시군구·읍면동 이름 목록. 행정안전부 법정동코드 공개 자료를 정리한 [cronozen-region-codes](https://www.npmjs.com/package/cronozen-region-codes) (Apache-2.0)에서 이름만 뽑아 만들었습니다.
