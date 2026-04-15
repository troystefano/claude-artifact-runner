import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Mail, Lock, GraduationCap, BookOpen, Users, Settings, Shield, KeyRound } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

const roles = [
  { id: 'seminarian', label: 'Seminarian', icon: GraduationCap, desc: 'Students in formation', color: 'border-blue-400 bg-blue-50 text-blue-700' },
  { id: 'faculty', label: 'Faculty', icon: BookOpen, desc: 'Instructors & professors', color: 'border-purple-400 bg-purple-50 text-purple-700' },
  { id: 'advisor', label: 'Formation Advisor', icon: Users, desc: 'Priests guiding formation', color: 'border-emerald-400 bg-emerald-50 text-emerald-700' },
  { id: 'administrator', label: 'Administrator', icon: Settings, desc: 'Deans & program oversight', color: 'border-amber-400 bg-amber-50 text-amber-700' },
];

export default function InstitutionalOnboarding() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !inviteCode || !selectedRole) {
      setError('Please fill in all fields and select your role');
      return;
    }
    setError('');
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30">
      <div className="w-full max-w-lg px-4">
        {/* Seminary Branding */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center mb-4 shadow-lg">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Precision Learning OS</h1>
          <p className="text-slate-600 mt-1">Formation through continuous assessment and accompaniment</p>
        </div>

        <Card className="border-2 shadow-lg">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-xl">Join Your Formation Program</CardTitle>
            <CardDescription>Enter your institutional credentials to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role Selection */}
              <div className="space-y-2">
                <Label className="text-sm font-semibold">Your Role</Label>
                <div className="grid grid-cols-2 gap-2">
                  {roles.map((role) => {
                    const Icon = role.icon;
                    const isSelected = selectedRole === role.id;
                    return (
                      <div
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                          isSelected ? role.color + ' shadow-sm' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 shrink-0" />
                          <div>
                            <div className="text-sm font-medium">{role.label}</div>
                            <div className="text-xs text-slate-500">{role.desc}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Institutional Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Institutional Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.name@seminary.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Invitation Code */}
              <div className="space-y-2">
                <Label htmlFor="invite">Invitation Code</Label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="invite"
                    type="text"
                    placeholder="Enter code from your program administrator"
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <p className="text-xs text-slate-500">Your program administrator will provide this code during onboarding.</p>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full py-5 text-base">
                Join Formation Program
              </Button>
            </form>

            {/* SSO Option */}
            <div className="relative mt-5">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <Button variant="outline" className="w-full mt-4 py-5 text-sm" disabled>
              <Shield className="h-4 w-4 mr-2" />
              Sign in with Institutional SSO
              <Badge variant="secondary" className="ml-2 text-xs">Coming Soon</Badge>
            </Button>

            <div className="text-center text-sm mt-5">
              Already have an account?{' '}
              <Link to="/" className="text-primary hover:underline font-semibold">
                Sign in
              </Link>
            </div>

            <p className="text-xs text-center text-slate-400 mt-4">
              By joining, you agree to the institutional data policies and formation program guidelines.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
