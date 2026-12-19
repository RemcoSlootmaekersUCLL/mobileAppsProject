import { useAuthStore } from "@/state/useAuthStore";
import PsychologistDashboard from "@/components/psychologist/PsychologistDashboard";
import VisitorHomeScreen from "@/components/HomePage/VisitorHomePage";

type Props = {
  psychologistsOnline?: number;
};

export default function HomeScreen(props: Props) {
  const role = useAuthStore((state) => state.user?.role);
  if (role === "psychologist") {
    return <PsychologistDashboard />;
  }

  return <VisitorHomeScreen {...props} />;
}
