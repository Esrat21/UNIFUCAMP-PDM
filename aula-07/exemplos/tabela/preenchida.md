# Onde fica isto no Android e no iOS?

| | O que procurar | Na pasta `android` | Na pasta `ios` |
|---|---|---|---|
| 1 | nome embaixo do ícone | `app/src/main/res/values/strings.xml`, `app_name` | `Info.plist`, `CFBundleDisplayName` |
| 2 | arquivos do ícone | `app/src/main/res/mipmap-*` | `Images.xcassets/AppIcon.appiconset` |
| 3 | identidade do app | `app/build.gradle`, `applicationId` | `project.pbxproj`, `PRODUCT_BUNDLE_IDENTIFIER` |
| 4 | versão que as pessoas leem | `app/build.gradle`, `versionName` | `Info.plist`, `CFBundleShortVersionString` |
| 5 | número de cada envio | `app/build.gradle`, `versionCode` | `Info.plist`, `CFBundleVersion` |
| 6 | pedido de localização | `AndroidManifest.xml`, `ACCESS_COARSE_LOCATION` e `ACCESS_FINE_LOCATION` | `Info.plist`, `NSLocationWhenInUseUsageDescription` |
| 7 | endereço `avisoscampus://` | `AndroidManifest.xml`, `android:scheme` | `Info.plist`, `CFBundleURLSchemes` |
| 8 | sistema mais antigo aceito | `node_modules/react-native/gradle/libs.versions.toml`, `minSdk` 24 | `project.pbxproj`, `IPHONEOS_DEPLOYMENT_TARGET` 16.4 |
| 9 | posições da tela | `AndroidManifest.xml`, `android:screenOrientation` | `Info.plist`, `UISupportedInterfaceOrientations` |
| 10 | código que abre a janela | `MainActivity.kt` | `AppDelegate.swift` e `SceneDelegate.swift` |

O valor 1.0 de `MARKETING_VERSION`, no `project.pbxproj`, não é a versão do app: o `Info.plist` traz 1.0.0 escrito direto.
