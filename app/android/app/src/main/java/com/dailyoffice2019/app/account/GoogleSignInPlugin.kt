package com.dailyoffice2019.app.account

import android.os.CancellationSignal
import androidx.core.content.ContextCompat
import androidx.credentials.ClearCredentialStateRequest
import androidx.credentials.CredentialManager
import androidx.credentials.CredentialManagerCallback
import androidx.credentials.GetCredentialRequest
import androidx.credentials.GetCredentialResponse
import androidx.credentials.exceptions.ClearCredentialException
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.GetCredentialException
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential

/**
 * Android's own "Sign in with Google" window, because Google refuses to sign anyone in inside a
 * web view. The page (app/src/helpers/firebaseAccount.js) gives the ID token to Firebase.
 *
 * Google answers only an app it knows: its application ID and signing certificate must be
 * registered in the Firebase project that the client ID belongs to (app/README.md).
 */
@CapacitorPlugin(name = "GoogleSignIn")
class GoogleSignInPlugin : Plugin() {

    @PluginMethod
    fun signIn(call: PluginCall) {
        val clientId = call.getString("clientId")
        if (clientId.isNullOrEmpty()) {
            call.reject("No client ID")
            return
        }
        val request = GetCredentialRequest.Builder()
            .addCredentialOption(GetSignInWithGoogleOption.Builder(clientId).build())
            .build()
        CredentialManager.create(context).getCredentialAsync(
            activity,
            request,
            CancellationSignal(),
            ContextCompat.getMainExecutor(context),
            object : CredentialManagerCallback<GetCredentialResponse, GetCredentialException> {
                override fun onResult(result: GetCredentialResponse) {
                    try {
                        val idToken = GoogleIdTokenCredential.createFrom(result.credential.data).idToken
                        call.resolve(JSObject().put("idToken", idToken))
                    } catch (error: Exception) {
                        call.reject("Google sent no ID token", "failed", error)
                    }
                }

                override fun onError(e: GetCredentialException) {
                    // Google also reports its refusals (an app it doesn't know) as cancelled, with a
                    // number: "[16] Account reauth failed." Only "[16] Cancelled by user." is one.
                    val message = e.message.orEmpty()
                    val cancelled = e is GetCredentialCancellationException &&
                        (!message.startsWith("[") || message.contains("cancelled by user", ignoreCase = true))
                    call.reject(e.message ?: e.type, if (cancelled) "cancelled" else "failed", e)
                }
            },
        )
    }

    /** So the next sign-in asks which account to use. */
    @PluginMethod
    fun signOut(call: PluginCall) {
        CredentialManager.create(context).clearCredentialStateAsync(
            ClearCredentialStateRequest(),
            CancellationSignal(),
            ContextCompat.getMainExecutor(context),
            object : CredentialManagerCallback<Void?, ClearCredentialException> {
                override fun onResult(result: Void?) = call.resolve()

                // Signing out of Firebase is what matters.
                override fun onError(e: ClearCredentialException) = call.resolve()
            },
        )
    }
}
