import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Group, PointLight, Shape, MathUtils, NoToneMapping } from 'three'

function face(...coords: number[]) {
  const shape = new Shape()
  shape.moveTo((coords[0]-210)/100, (160-coords[1])/100)
  for (let i=2; i<coords.length; i+=2) shape.lineTo((coords[i]-210)/100, (160-coords[i+1])/100)
  shape.closePath()
  return shape
}

// Each facet uses the same 420 × 320 coordinate system as the flat mark.
const back = [
  { shape: face(0,0,138,0,408,320,257,320), color:'#ae3005', depth:.18 },
  { shape: face(0,0,138,0,231,89,179,127), color:'#ff9314', depth:.21 },
  { shape: face(181,187,314,187,408,320), color:'#ff5700', depth:.21 },
]
const front = [
  { shape: face(218,187,420,0,314,187), color:'#a62b00', depth:.12 },
  { shape: face(0,320,90,186,173,137,108,232,291,0,420,0,310,134,218,204,131,320), color:'#ff6105', depth:.24 },
  { shape: face(291,0,305,0,240,65), color:'#ffb42b', depth:.255 },
]

function Facets({ parts }: {parts: typeof front}) {
  return parts.map(({shape, color, depth}) => (
    <mesh key={shape.uuid}>
      <extrudeGeometry args={[shape, {depth, bevelSegments:2, bevelSize:.009, bevelThickness:.012}]} />
      <meshStandardMaterial color={color} metalness={.22} roughness={.36}/>
    </mesh>
  ))
}

function Mark() {
  const body = useRef<Group>(null!)
  const rear = useRef<Group>(null!)
  const ribbon = useRef<Group>(null!)
  const light = useRef<PointLight>(null!)
  const elapsed = useRef(0)
  useFrame(({pointer, invalidate}, delta) => {
    const dt = Math.min(delta, .05)
    elapsed.current += dt
    const remaining = Math.pow(Math.max(0, 1-elapsed.current/1.2), 4)
    rear.current.position.set(-remaining*2, remaining*1.65, -.24)
    ribbon.current.position.set(remaining*2, -remaining*1.65, .02)
    const rotation = body.current.rotation
    const x = -.09-pointer.y*.25
    const y = -.21+pointer.x*.38
    rotation.x = MathUtils.damp(rotation.x,x,7,dt)
    rotation.y = MathUtils.damp(rotation.y,y,7,dt)
    light.current.position.set(rotation.y*9+2, -rotation.x*9+.7, 3)
    if (remaining || Math.abs(rotation.x-x)+Math.abs(rotation.y-y)>.0005) invalidate()
  })
  return (
    <>
      <ambientLight intensity={1.25}/>
      <directionalLight position={[-4,5,4]} intensity={2.1}/>
      <pointLight ref={light} color="#ffe2b2" intensity={23}/>
      <group ref={body} rotation={[.28,-.8,.035]}>
        <group ref={rear}><Facets parts={back}/></group>
        <group ref={ribbon}><Facets parts={front}/></group>
      </group>
    </>
  )
}

export default function Logo3D({visible}: {visible:boolean}) {
  return (
    <Canvas camera={{position:[0,0,8], fov:38}} dpr={[1,1.6]}
      frameloop={visible ? 'demand' : 'never'} gl={{alpha:true,antialias:true,toneMapping:NoToneMapping}}
      onCreated={({gl,invalidate,pointer}) => {
        const canvas = gl.domElement
        canvas.addEventListener('pointermove', e => {
          pointer.set(2*e.offsetX/canvas.clientWidth-1,1-2*e.offsetY/canvas.clientHeight)
          invalidate()
        })
        canvas.addEventListener('pointerleave', () => {pointer.set(0,0); invalidate()})
      }}>
      <Mark />
    </Canvas>
  )
}
