export const productNames = [
	"Voltom",
	"Tubu",
	"fotone",
	"nano-fw",
	"nano-ux",
	"miral",
	"nano-ssg",
];

export const getOrbitPoint = (index: number, phase: number) => {
	const angle = ((index - phase) * 2 * Math.PI) / productNames.length;
	const depth = Math.cos(angle);

	const point = {
		x: 0.73 * Math.sin(angle),
		y: -0.51 * depth,
		scale: 0.224 + 0.061 * depth,
		depth,
	};

	return point;
};

const vertex = `
attribute vec2 corner;
uniform vec2 center, size;

varying vec2 uv;
void main() {
  
  gl_Position = vec4(center + corner * size, 0., 1.);
  uv = vec2(corner.x + 1., 1. - corner.y) * .5;
}`;

const fragment = `
precision mediump float;
uniform sampler2D badge;
varying vec2 uv;
void main() { gl_FragColor = texture2D(badge, uv); }`;

export const createProductCloud = (
	canvas: HTMLCanvasElement,
	images: HTMLImageElement[],
) => {
	const gl = canvas.getContext("webgl", { alpha: true, depth: false });
	if (!gl) return null;

	const program = gl.createProgram();
	const buffer = gl.createBuffer();

	for (const [kind, source] of [
		[gl.VERTEX_SHADER, vertex],
		[gl.FRAGMENT_SHADER, fragment],
	] as const) {
		const shader = gl.createShader(kind);
		if (!shader) continue;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
		gl.deleteShader(shader);
	}

	gl.linkProgram(program);

	const textures: WebGLTexture[] = [];

	const dispose = () => {
		for (const texture of textures) gl.deleteTexture(texture);
		gl.deleteBuffer(buffer);
		gl.deleteProgram(program);
	};

	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		dispose();
		return null;
	}

	gl.useProgram(program);
	gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

	gl.bufferData(
		gl.ARRAY_BUFFER,
		new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
		gl.STATIC_DRAW,
	);

	const corner = gl.getAttribLocation(program, "corner");

	gl.enableVertexAttribArray(corner);
	gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
	gl.enable(gl.BLEND);

	gl.blendFuncSeparate(
		gl.SRC_ALPHA,
		gl.ONE_MINUS_SRC_ALPHA,
		gl.ONE,
		gl.ONE_MINUS_SRC_ALPHA,
	);

	for (const image of images) {
		const texture = gl.createTexture();

		textures.push(texture);
		gl.bindTexture(gl.TEXTURE_2D, texture);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	}

	const center = gl.getUniformLocation(program, "center");
	const size = gl.getUniformLocation(program, "size");

	const draw = (phase: number) => {
		const density = Math.min(window.devicePixelRatio, 2);
		const width = Math.max(1, Math.round(canvas.clientWidth * density));
		const height = Math.max(1, Math.round(canvas.clientHeight * density));

		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
		}

		gl.viewport(0, 0, width, height);
		gl.clear(gl.COLOR_BUFFER_BIT);

		const orbit = textures
			.map((texture, index) => {
				const badge = { texture, ...getOrbitPoint(index, phase) };
				return badge;
			})
			.sort((a, b) => a.depth - b.depth);

		for (const { texture, x, y, scale } of orbit) {
			gl.uniform2f(center, x, y);
			gl.uniform2f(size, (scale * height) / width, scale);
			gl.bindTexture(gl.TEXTURE_2D, texture);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		}
	};

	const result = { draw, dispose };
	return result;
};
