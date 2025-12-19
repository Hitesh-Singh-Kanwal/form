import React, { useState } from 'react';

import { ArrowRight, Menu, X } from 'lucide-react';

export default function PrimaLabsWebsite() {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
 
  return (

    <div className="min-h-screen bg-white">

      {/* Navigation */}

      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="flex justify-between items-center h-16">

            <div className="flex items-center">

              <div className="text-xl font-light text-gray-900 font-sans">

                PrimaLabs<span className="text-orange-600">.AI</span>

              </div>

            </div>

           

            {/* Desktop Navigation */}

            <div className="hidden md:flex items-center space-x-8">

              <a href="#problem" className="text-gray-600 hover:text-gray-900 font-light transition-colors font-sans">Problem</a>

              <a href="#solution" className="text-gray-600 hover:text-gray-900 font-light transition-colors font-sans">Solution</a>

              <a href="#contact" className="text-orange-600 hover:text-orange-700 font-light transition-colors font-sans">

                Contact

              </a>

            </div>

            {/* Mobile menu button */}

            <button

              className="md:hidden"

              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}

            >

              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}

            </button>

          </div>

        </div>

        {/* Mobile Navigation */}

        {mobileMenuOpen && (

          <div className="md:hidden bg-white border-t border-gray-100">

            <div className="px-6 pt-2 pb-3 space-y-1">

              <a href="#problem" className="block px-3 py-2 text-gray-600 font-sans">Problem</a>

              <a href="#solution" className="block px-3 py-2 text-gray-600 font-sans">Solution</a>

              <a href="#contact" className="block px-3 py-2 text-orange-600 font-sans">Contact</a>

            </div>

          </div>

        )}

      </nav>

      {/* Hero Section */}

      <section className="bg-white py-20 lg:py-24">

        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          <h1 className="text-3xl lg:text-5xl font-light text-gray-900 mb-8 leading-tight tracking-tight">

            Enterprise AI infrastructure wastes up to 60% of its potential through suboptimal configurations

          </h1>

          <div className="space-y-5 text-base lg:text-lg text-gray-600 font-light leading-relaxed">

            <p>

              We solve the configuration optimization problem that no one else addresses. While platform providers optimize execution and startups optimize specific layers, PrimaLabs determines which configuration to run in the first place.

            </p>

            <p>

              This is a discrete optimization problem spanning billions of combinations—validated at exascale, battle-tested on the world's most powerful supercomputers.

            </p>

          </div>

          <div className="mt-8">

            <a href="#contact" className="inline-flex items-center text-orange-600 hover:text-orange-700 text-lg font-light">

              Get in touch <ArrowRight className="ml-2" size={20} />

            </a>

          </div>

        </div>

      </section>

      {/* The Hypothesis */}

      <section id="problem" className="py-20 bg-gray-50">

        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          <h2 className="text-sm uppercase tracking-wider text-orange-600 mb-6 font-light">

            The Hypothesis

          </h2>

         

          <div className="space-y-10 text-base text-gray-700 font-light leading-relaxed">

            <div>

              <h3 className="text-2xl lg:text-3xl text-gray-900 mb-4 font-light">

                GPU utilization across AI data centers averages just 60-70%. Over 75% of organizations report utilization below 70% even at peak load.

              </h3>

              <p>

                This inefficiency stems from a fundamental mismatch: AI hardware has evolved faster than the tools to configure it. Deploying a single model like Llama-70B involves billions of possible configurations across quantization, parallelism, serving frameworks, and hardware platforms. Most organizations set these values once based on vendor defaults or blog posts and never revisit them.

              </p>

            </div>

            <div>

              <h3 className="text-2xl lg:text-3xl text-gray-900 mb-4 font-light">

                Manual tuning doesn't scale. Continuous optimization methods break on discrete choices. Hardware heterogeneity multiplies the problem.

              </h3>

              <p>

                A senior MLOps engineer might spend weeks optimizing a single model deployment, testing perhaps 50-100 configurations through trial and error. With thousands of valid configurations per hardware target and new models arriving monthly, manual optimization creates permanent backlogs. Meanwhile, gradient-based and interpolation methods assume smooth, continuous parameter spaces—they fail catastrophically on the categorical decisions that dominate AI configurations.

              </p>

            </div>

            <div className="border-l-2 border-orange-600 pl-6 my-8">

              <p className="text-lg text-gray-900 italic">

                Over 70% of AI configuration decisions are categorical or discrete. Batch sizes must be powers of 2. Quantization schemes are architectural choices. Parallelism strategies are discrete selections. This is not a continuous optimization problem with a few discrete variables—it is a discrete optimization problem with occasional continuous parameters.

              </p>

            </div>

            <div>

              <h3 className="text-2xl lg:text-3xl text-gray-900 mb-4 font-light">

                The accelerator landscape has fragmented across NVIDIA, AMD, Intel, Google TPUs, and custom ASICs. Each platform has distinct memory hierarchies, interconnect topologies, and software stacks.

              </h3>

              <p>

                Configurations optimized for one platform perform poorly—or fail entirely—on another. Enterprises increasingly operate mixed fleets: NVIDIA H100s for training, AMD MI300X for cost-sensitive inference, specialized accelerators for specific workloads. Yet no one provides systematic optimization across this heterogeneous reality.

              </p>

            </div>

            <div>

              <h3 className="text-2xl lg:text-3xl text-gray-900 mb-4 font-light">

                The critical gap: platform providers optimize execution on their hardware. Infrastructure startups optimize specific layers. But no one systematically searches the configuration space to determine which configuration to run in the first place.

              </h3>

              <p>

                NVIDIA makes TensorRT-LLM run faster on NVIDIA GPUs. AMD optimizes ROCm for AMD hardware. Modular compiles efficiently. Lemurian optimizes data movement. CentML provides deployment presets. Each excels at their layer—but before any of these solutions touch your workload, you must decide: which of the billions of possible configurations should you execute?

              </p>

            </div>

            <div>

              <h3 className="text-2xl lg:text-3xl text-gray-900 mb-4 font-light">

                Three years ago, expert heuristics sufficed. Today, Hugging Face hosts over one million models, and configuration spaces exceed 10⁹ combinations—far beyond human intuition.

              </h3>

              <p>

                Heuristics developed for GPT-2 on V100s don't transfer to Mixtral on MI300X. The configuration space has exploded as new dimensions emerged: multiple quantization formats, diverse serving frameworks, hybrid parallelism strategies, attention optimizations. What was manageable through tribal knowledge has become a fundamentally different class of problem—one that demands purpose-built discrete optimization at scale.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* The Solution */}

      <section id="solution" className="py-20 bg-white">

        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          <h2 className="text-sm uppercase tracking-wider text-orange-600 mb-6 font-light">

            Hardware-in-the-Loop Optimization

          </h2>

         

          <div className="space-y-10 text-base text-gray-700 font-light leading-relaxed">

            <div>

              <h3 className="text-2xl lg:text-3xl text-gray-900 mb-4 font-light">

                PrimaLabs provides discrete-native Bayesian optimization purpose-built for AI deployment configurations.

              </h3>

              <p>

                Our optimization engine represents categorical and discrete variables in their native form—no false distance metrics, no continuous relaxation that wastes evaluations. True discrete variables, unordered categoricals, conditional parameters, and explicit constraint handling.

              </p>

            </div>

            <div className="grid md:grid-cols-3 gap-6 py-6">

              <div>

                <div className="text-3xl text-gray-900 mb-2 font-light">10⁹+</div>

                <p className="text-sm text-gray-600">configurations explored via intelligent Bayesian search</p>

              </div>

              <div>

                <div className="text-3xl text-gray-900 mb-2 font-light">87%</div>

                <p className="text-sm text-gray-600">strong scaling efficiency validated at exascale</p>

              </div>

              <div>

                <div className="text-3xl text-gray-900 mb-2 font-light">up to 60%</div>

                <p className="text-sm text-gray-600">infrastructure cost reduction through optimization</p>

              </div>

            </div>

            <div>

              <h3 className="text-2xl lg:text-3xl text-gray-900 mb-4 font-light">

                Multi-objective Pareto optimization reveals complete trade-off surfaces across accuracy, latency, throughput, cost, and memory.

              </h3>

              <p>

                Rather than forcing arbitrary weights between objectives, we discover the complete Pareto frontier. Decision-makers see the full trade-off surface and select configurations based on specific business constraints.

              </p>

            </div>

            <div>

              <h3 className="text-2xl lg:text-3xl text-gray-900 mb-4 font-light">

                Hardware-agnostic architecture enables optimization across NVIDIA, AMD, Intel, ARM without vendor lock-in.

              </h3>

              <p>

                Our abstraction layer separates optimization logic from hardware-specific execution. Validated on Frontier (37,000 AMD MI250X GPUs), Summit (27,000 NVIDIA V100 GPUs), and Aurora (Intel Max). Identical workflows across all platforms.

              </p>

            </div>

            <div>

              <h3 className="text-2xl lg:text-3xl text-gray-900 mb-4 font-light">

                Multi-fidelity optimization achieves 10-100x cost reduction through early stopping and transfer learning.

              </h3>

              <p>

                We use cheap, low-fidelity evaluations to filter poor configurations before investing in expensive high-fidelity evaluations. Early performance predicts final performance—configurations performing poorly after one epoch are unlikely to become optimal after 100 epochs.

              </p>

            </div>

            <div className="border-l-2 border-orange-600 pl-6 my-8">

              <p className="text-lg text-gray-900">

                Battle-tested on the world's three major supercomputing facilities across Large Language Models, Graph Neural Networks for materials science, and Foundation Models for climate modeling. Validated at scales no commercial framework has achieved.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Contact Section */}

      <section id="contact" className="py-20 bg-gray-50">

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">

          <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-6">

            Let's talk about optimizing your AI infrastructure

          </h2>

          <p className="text-lg text-gray-600 mb-8 font-light">

            Reach out to discuss how Hardware-in-the-Loop optimization can reduce your infrastructure costs by up to 60%

          </p>

          <a

            href="mailto:hello@primalabs.ai"

            className="inline-flex items-center text-orange-600 hover:text-orange-700 text-lg font-light border-b-2 border-orange-600 pb-1"

          >

            hello@primalabs.ai

          </a>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-white py-12 border-t border-gray-100">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="flex flex-col md:flex-row justify-between items-center">

            <div className="text-sm text-gray-500 font-light mb-4 md:mb-0">

              PrimaLabs<span className="text-orange-600">.AI</span> © 2025

            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-500 font-light">

              <a href="#terms" className="hover:text-gray-900">Terms of service</a>

              <span>·</span>

              <a href="#privacy" className="hover:text-gray-900">Privacy notice</a>

            </div>

          </div>

        </div>

      </footer>

    </div>

  );

}

