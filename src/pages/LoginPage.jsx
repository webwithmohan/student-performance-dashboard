import { useState } from 'react'

const LoginPage = () => {
  const [message, setMessage] = useState('')

  const handleLogin = (event) => {
    event.preventDefault()
    setMessage('Login is not connected yet. Please try again later.')
  }

  return (
    <main className="flex min-h-screen w-full text-left text-[#172c3c]">
      <div className="grid min-h-screen min-w-0 flex-1 place-items-center bg-gradient-to-br from-emerald-50 via-[#f5f8f6] to-amber-50 px-4 py-8 sm:px-5">
        <section
          className="w-full max-w-[440px] rounded-[20px] border border-[#dce5e7]/90 bg-white p-6 shadow-[0_24px_70px_rgba(27,55,62,0.1)] sm:p-11"
          aria-labelledby="login-title"
        >
          <div className="mb-[42px] flex items-center gap-[10px] text-xs font-bold tracking-[1.5px]">
            <span className="grid size-[34px] place-items-center rounded-[10px] bg-[#1d7b72] text-[17px] text-white" aria-hidden="true">S</span>
            <span>STUDENT PERFORMANCE DASHBOARD</span>
          </div>

          <p className="mb-2 text-[11px] font-bold tracking-[1.8px] text-[#1d7b72]">WELCOME BACK</p>
          <h1 id="login-title" className="mb-[10px] text-[clamp(26px,6vw,32px)] font-bold leading-tight tracking-[-0.8px] text-[#172c3c]">
            Sign in to your account
          </h1>
          <p className="mb-[30px] text-sm leading-relaxed text-[#657783]">
            Enter your student details to access your dashboard.
          </p>

          <form className="flex flex-col" onSubmit={handleLogin}>
            <label className="mb-2 text-[13px] font-semibold" htmlFor="register-number">
              Register number
            </label>
            <input
              className="mb-5 min-h-12 w-full rounded-[9px] border border-[#dce5e7] bg-white px-[13px] text-sm text-[#172c3c] outline-none transition placeholder:text-[#9aa8ad] focus:border-[#1d7b72] focus:ring-[3px] focus:ring-[#1d7b72]/15 scheme-light"
              id="register-number"
              name="registerNumber"
              type="text"
              placeholder="Enter your register number"
              autoComplete="username"
              required
            />

            <label className="mb-2 text-[13px] font-semibold" htmlFor="birthday">
              Date of birth
            </label>
            <input
              className="mb-5 min-h-12 w-full rounded-[9px] border border-[#dce5e7] bg-white px-[13px] text-sm text-[#172c3c] outline-none transition focus:border-[#1d7b72] focus:ring-[3px] focus:ring-[#1d7b72]/15 scheme-light"
              id="birthday"
              name="birthday"
              type="date"
              autoComplete="bday"
              required
            />

            <button
              className="mt-1 min-h-[49px] rounded-[9px] bg-[#1d7b72] text-sm font-bold text-white transition hover:bg-[#17685f] active:translate-y-px focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#1d7b72]/35"
              type="submit"
            >
              Log in
            </button>
            {/* <button
              className="mt-4 self-center rounded px-2 py-1 text-[13px] font-semibold text-[#1d7b72] hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#1d7b72]/35"
              type="button"
              onClick={() => setMessage('Password recovery is not available yet.')}
            >
              Forgot password?
            </button> */}
            {message && (
              <p className="mt-3 text-center text-[13px] text-[#657783]" role="status">
                {message}
              </p>
            )}
          </form>

          <p className="mt-7 border-t border-[#edf1f1] pt-5 text-center text-xs text-[#657783]">
            Your academic journey, all in one place.
          </p>
        </section>
      </div>
    </main>
  )
}

export default LoginPage
