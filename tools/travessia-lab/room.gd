extends SceneTree

# Mesmo traço sintético de room.cjs. Plataforma unilateral e alvo fixo.
var pos := Vector2(48,193)
var speed := 0.0
var tick := 0
var hits := 0
var actor := ColorRect.new()

func block(x,y,w,h):
	var rect = ColorRect.new()
	rect.position = Vector2(x,y)
	rect.size = Vector2(w,h)
	root.add_child(rect)

func _initialize():
	block(0,193,420,10)
	block(96,150,134,8)
	block(158,130,14,20)
	actor.size = Vector2(14,20)
	root.add_child(actor)

func _physics_process(_delta):
	if tick == 0:
		speed = -7.5
		print("ready ms ",Time.get_ticks_msec())
	if tick < 45:
		pos.x += 2
	speed += 0.4
	var before = pos.y
	pos.y += speed
	if pos.x >= 96 and pos.x <= 230 and before <= 150 and pos.y >= 150:
		pos.y = 150
		speed = 0
	if tick in [8,31,54,77] and abs(pos.x-158) <= 48 and abs(pos.y-150) <= 22:
		hits += 1
	actor.position = pos-Vector2(7,20)
	tick += 1
	if tick == 120:
		print(pos," hits ",hits," elapsed ms ",Time.get_ticks_msec())
	return tick >= 120
