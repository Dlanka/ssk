import AuthLayout from "../components/AuthLayout";
import Form from "./components/Form";

export default function SignUpPage() {
  return (
    <AuthLayout
      title="Create Account"
      imageUrl="/images/auth/signup/model.png"
      imageClassName="object-contain"
    >
      <Form />
    </AuthLayout>
  );
}
