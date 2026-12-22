import { useAuthStore } from "@/state/useAuthStore";
import PsychologistDashboard from "@/components/psychologist/PsychologistDashboard";
import VisitorHomeScreen from "@/components/HomePage/VisitorHomePage";

export default function HomeScreen() {
  const role = useAuthStore((state) => state.user?.role);
  if (role === "psychologist") {
    return <PsychologistDashboard />;
  }

  return <VisitorHomeScreen />;
}
