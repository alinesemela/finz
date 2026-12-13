import { Calculator, Clock, Moon, Sun, TrendingUp } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { useTheme } from '@/hooks/useTheme'

import { Button } from './Button'
import { Divider } from './Divider'

export function Header() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="border-b border-(--border) px-6 py-3">
      <nav
        aria-label="Navegação principal"
        className="flex items-center justify-between"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg transition-opacity hover:opacity-85"
          aria-label="Ir para página inicial do FinZ.ai"
        >
          <div className="bg-primary flex h-9 w-9 items-center justify-center rounded-full">
            <Calculator size={20} className="text-primary-foreground" />
          </div>
          <span className="text-lg">
            <span className="text-muted-foreground font-medium">FinZ</span>
            <span className="font-extrabold">.ai</span>
          </span>
        </Link>

        {/* Actions Buttons */}
        <div className="flex items-center gap-1">
          <Button
            variant={pathname === '/' ? 'secondary' : 'ghost'}
            icon={TrendingUp}
            aria-label="Nova Simulação"
            onClick={() => navigate('/')}
          >
            <span className="hidden sm:inline">Nova Simulação</span>
          </Button>
          <Button
            variant={pathname === '/historico' ? 'secondary' : 'ghost'}
            icon={Clock}
            aria-label="Histórico"
            onClick={() => navigate('/historico')}
          >
            <span className="hidden sm:inline">Histórico</span>
          </Button>
          <Divider orientation="vertical" />
          <Button
            aria-label={
              'Mudar para tema ' + (theme === 'light' ? 'escuro' : 'claro')
            }
            variant="ghost"
            icon={theme === 'light' ? Moon : Sun}
            onClick={toggleTheme}
          />
        </div>
      </nav>
    </header>
  )
}
