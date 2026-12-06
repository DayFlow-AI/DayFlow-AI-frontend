const googleLogin = () => {
  const params = new URLSearchParams();
  params.append("client_id", import.meta.env.VITE_CLIENT_ID);
  params.append("scope", "openid email profile");
  params.append("redirect_uri", import.meta.env.VITE_REDIRECT_URI);
  params.append("response_type", "code");
  params.append("access_type", "offline");
  params.append("prompt", "consent");
  window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
};
export default googleLogin;
