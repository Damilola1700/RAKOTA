import { registerUser } from "../service/api";
import { Icon } from "@iconify/react";
import { InputGroup, Label, TextField, Button } from "@heroui/react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const slides = [
  {
    heading: "Your business deserves better records.",
    description:
      "Move beyond scattered notes and keep your records together in one place.",
  },
  {
    heading: "Every transaction, accounted for.",
    description: "Keep track of sales, payments, and other expenses.",
  },
  {
    heading: "From everyday records to better clarity.",
    description: "See your business activity in one simple dashboard.",
  },
];

function SignUp() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
 const handleSubmit = async (e) => {
  e.preventDefault();

  setErrorMessage("");
  if (!email.trim() || !password.trim()) {
    return setErrorMessage("Please fill in all fields.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return setErrorMessage("Please enter a valid email address.");
  }

  if (password.length < 8) {
    return setErrorMessage("Password must be at least 8 characters.");
  }


  try {
    setLoading(true);
    const response = await registerUser({ email, password });

    console.log(response.data);

    navigate("/");

  } catch (error) {
    console.error("Error registering user:", error);

    setErrorMessage(
      error.response?.data?.message || "Registration failed. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="mx-auto min-h-screen w-full p-3 sm:p-5 lg:p-8">
      <div className="relative mx-auto grid min-h-[600px] w-full max-w-[1150px] gap-5 overflow-hidden rounded-2xl p-3 sm:rounded-3xl sm:p-5 lg:min-h-[700px] lg:grid-cols-[minmax(0,1fr)_minmax(360px,460px)] lg:gap-8 lg:rounded-[32px] lg:p-8">
        <img
          src="https://res.cloudinary.com/rur5cqsg/image/upload/Cozy_Small_Business_Desk_Flat_Lay.png"
          alt="digital notebook"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#1C2420]/60" />

        <div className="relative z-10 flex min-h-[100px] flex-col justify-between p-2 sm:p-3 lg:min-h-0 lg:p-4">
          <div className="flex w-full items-center justify-start lg:justify-between">
            <Link to="/" className="hidden lg:block">
              <img
                src="https://res.cloudinary.com/rur5cqsg/image/upload/Rakota_logo.png"
                alt="RAKOTA logo"
                className="h-8 w-auto object-contain"
              />
            </Link>

            <Link
              to="/"
              className="lg:hidden block justify-start flex items-center gap-2 rounded-lg py-2 text-right font-sans text-xs font-medium text-white transition-opacity hover:opacity-80 sm:text-sm"
            >
              <ArrowLeft className="size-4 shrink-0" />
              <span>Back to website</span>
            </Link>
          </div>

          {/* Carousel: large screens only */}
          <div className="absolute bottom-8 left-5 right-5 hidden flex-col lg:flex lg:bottom-8 lg:left-6 lg:right-6 xl:left-8 xl:right-8">
            <h2 className="w-full max-w-[560px] font-heading text-3xl font-semibold leading-tight text-white xl:text-4xl">
              {slides[activeSlide].heading}
            </h2>

            <p className="mt-4 max-w-[480px] font-sans text-base leading-7 text-white/90">
              {slides[activeSlide].description}
            </p>

            <div className="mt-7 flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.heading}
                  type="button"
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  onClick={() => setActiveSlide(index)}
                  className={`h-[5px] rounded-full transition-all duration-300 ${
                    activeSlide === index
                      ? "w-14 bg-white"
                      : "w-8 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex w-full items-center justify-center py-2 sm:py-4 lg:py-0">
          <div className="mx-auto flex w-full max-w-[460px] flex-col items-center justify-center rounded-2xl border border-default-200 bg-surface p-5 shadow-xl sm:rounded-3xl sm:p-7 md:p-8">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-5"
            >
              <div className="space-y-2">
                <h1 className="font-heading text-2xl font-bold leading-tight text-[#1C2420] sm:text-[26px]">
                  Create Your Account
                </h1>

                <p className="font-sans text-sm leading-6 text-[#68736C]">
                  Sign up to keep track of every expense without the stress of
                  scattered records.
                </p>
              </div>

              <div className="space-y-4">
                <TextField fullWidth name="email" type="email">
                  <Label className="font-heading text-sm font-bold sm:text-[15px]">
                    Email address
                  </Label>

                  <InputGroup
                    fullWidth
                    className="h-12 rounded-lg border border-[#E4E8E4] focus-within:border-[#07865A] focus-within:ring-0"
                  >
                    <InputGroup.Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="font-sans focus:outline-none focus-visible:outline-none"
                      placeholder="name@email.com"
                    />
                  </InputGroup>
                </TextField>

                <TextField fullWidth name="password">
                  <Label className="font-heading text-sm font-bold sm:text-[15px]">
                    Password
                  </Label>

                  <InputGroup
                    fullWidth
                    className="h-12 rounded-lg border border-[#E4E8E4] focus-within:border-[#07865A] focus-within:ring-0"
                  >
                    <InputGroup.Input
                      className="font-sans focus:outline-none focus-visible:outline-none"
                      placeholder="Enter password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      aria-pressed={showPassword}
                      className="flex shrink-0 items-center justify-center px-3 text-[#68736C] hover:text-[#1C2420] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#07865A]"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </InputGroup>
                </TextField>
              </div>
              
                {/* error message */}
              {errorMessage && (
                <p role="alert" className="-mt-2 text-sm text-red-600">
                  {errorMessage}
                </p>
              )}

             
              <Button
                type="submit"
                isDisabled={loading}
                className="h-12 w-full justify-center rounded-xl bg-[#07865A] font-sans font-medium text-white transition-colors hover:bg-[#086548]"
              >
                {loading ? "Signing up..." : "Sign Up"}
              </Button>


              <div className="flex items-center gap-4">
                <span className="h-px flex-1 bg-[#E4E8E4]" />
                <span className="font-sans text-sm text-[#68736C]">or</span>
                <span className="h-px flex-1 bg-[#E4E8E4]" />
              </div>

              <Button
                className="h-12 w-full justify-center gap-3 rounded-full border border-default-200 bg-surface font-sans font-medium text-foreground transition-colors hover:bg-default/50"
                variant="tertiary"
              >
                <Icon icon="devicon:google" width="20" height="20" />
                Continue with Google
              </Button>

              <p className="text-center font-sans text-sm leading-6 text-[#68736C]">
                Already have an account?{" "}
                <Link
                  to="/signIn"
                  className="font-bold text-[#1C2420] transition-colors hover:text-[#07865A]"
                >
                  Sign in here
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
export default SignUp;
