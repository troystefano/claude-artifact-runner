import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GraduationCap, BookOpen, Users, Settings } from 'lucide-react';

const roles = [
  {
    id: 'student',
    name: 'Student',
    persona: 'Liam O\'Brien',
    description: 'Year 4 Seminarian - Take assessments, view reports, track growth',
    icon: GraduationCap,
    route: '/student-dashboard',
    color: 'bg-blue-500'
  },
  {
    id: 'faculty',
    name: 'Faculty',
    persona: 'Dr. Sarah Chen',
    description: 'Systematic Theology Professor - Create assessments, review results',
    icon: BookOpen,
    route: '/faculty-dashboard',
    color: 'bg-purple-500'
  },
  {
    id: 'advisor',
    name: 'Formation Advisor',
    persona: 'Fr. Michael Torres',
    description: 'Oversee advisees, manage growth plans, track progress',
    icon: Users,
    route: '/advisor-dashboard',
    color: 'bg-green-500'
  },
  {
    id: 'administrator',
    name: 'Administrator',
    persona: 'Dr. Patricia Williams',
    description: 'System admin - Analytics, user management, system configuration',
    icon: Settings,
    route: '/admin-dashboard',
    color: 'bg-amber-500'
  }
];

export default function RoleSelection() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const handleRoleSelect = (route: string) => {
    navigate(route);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Precision Learning OS
          </h1>
          <p className="text-xl text-slate-600">
            Seminary Education Platform - Role Selection Demo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Card
                key={role.id}
                className={`cursor-pointer transition-all hover:shadow-lg border-2 ${
                  selectedRole === role.id ? 'border-primary' : 'border-transparent'
                }`}
                onClick={() => setSelectedRole(role.id)}
              >
                <CardHeader>
                  <div className={`w-16 h-16 ${role.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{role.name}</CardTitle>
                  <CardDescription className="text-sm font-semibold text-primary">
                    {role.persona}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-6">
                    {role.description}
                  </p>
                  <Button
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRoleSelect(role.route);
                    }}
                  >
                    Enter as {role.name}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-600">
                <strong>Demo Purpose:</strong> This prototype showcases the app flow and features for each user role.
                Select a role above to explore the respective dashboard and key features.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
