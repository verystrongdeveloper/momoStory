# Gemini Helium

앱의 직접 호출과 Express 서버는 shared/geminiModels.js의 gemini-helium만 사용합니다. 기존 모델 설정이나 요청의 model 값은 무시합니다. 할당량 초과나 장애 시 다른 모델을 호출하지 않습니다.

기존 키 묶음에서는 Gemini 키만 읽습니다. 설정에서 키를 다시 저장하면 단일 키로 덮어씁니다.

[Google 요금표](https://ai.google.dev/gemini-api/docs/pricing#gemini-helium)에서 무료 등급과 유료 요금을 확인할 수 있습니다. 무료로 사용하려면 결제가 연결되지 않은 프로젝트의 키를 사용하세요. 모델은 자동으로 변경되지 않습니다.

검증 명령은 npm run test:gemini-models 및 npm run test:language 입니다.
