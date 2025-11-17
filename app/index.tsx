// app/index.tsx
import { Redirect } from "expo-router";

export default function Index() {
    // later you can check token here and redirect to /home instead
    return <Redirect href="/(auth)/login" />;
}
