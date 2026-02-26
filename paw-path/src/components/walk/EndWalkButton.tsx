import { useState } from 'react'
import { useNavigate }  from 'react-router-dom'
import { useWalkStore } from '@/store/walkStore'
import { Button }       from '@/components/ui/Button'
import { Modal }        from '@/components/ui/Modal'

export function EndWalkButton() {
  const navigate  = useNavigate()
  const endWalk   = useWalkStore((s) => s.endWalk)
  const [confirm, setConfirm] = useState(false)

  function handleEnd() {
    endWalk()
    navigate('/walk/summary')
  }

  return (
    <>
      <Button
        variant="danger"
        size="lg"
        onClick={() => setConfirm(true)}
        className="w-full rounded-none"
      >
        End walk
      </Button>

      <Modal open={confirm} onClose={() => setConfirm(false)} title="End this walk?">
        <p className="mb-6 text-gray-600">Your route and stats will be saved.</p>
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => setConfirm(false)}>
            Keep walking
          </Button>
          <Button variant="danger" className="flex-1" onClick={handleEnd}>
            End walk
          </Button>
        </div>
      </Modal>
    </>
  )
}
