package com.cooknote

import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.swmansion.rnscreens.fragment.restoration.RNScreensFragmentFactory
import com.zoontek.rnbootsplash.RNBootSplash

class MainActivity : ReactActivity() {

  // Nom du composant enregistré dans index.js (AppRegistry.registerComponent).
  override fun getMainComponentName(): String = "CookNote"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName)

  override fun onCreate(savedInstanceState: Bundle?) {
    // 1. React Navigation (react-native-screens) : évite un plantage si l'activité est recréée.
    supportFragmentManager.fragmentFactory = RNScreensFragmentFactory()
    // 2. Bootsplash : affiche le splash natif jusqu'à BootSplash.hide() côté JavaScript.
    RNBootSplash.init(this, R.style.BootTheme)
    super.onCreate(savedInstanceState)
  }
}
