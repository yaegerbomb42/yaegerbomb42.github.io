// EVERGROVE §10: Gentle Kinetic Automation (Motion / Torque System)
export interface KineticProducer {
  id: string;
  type: 'waterwheel' | 'windmill' | 'hand_crank';
  powerOutput: number; // Waterwheel: 20, Windmill: 5-25, Crank: 2
}

export interface KineticConsumer {
  id: string;
  type: 'mill' | 'sawmill' | 'lift' | 'sprinkler' | 'auto_feeder';
  powerRequired: number; // Mill: 10, Sawmill: 15, Lift: 8, Sprinkler: 2
  isActive: boolean;
}

export class AutomationEngine {
  public producers: KineticProducer[] = [];
  public consumers: KineticConsumer[] = [];

  public addProducer(type: 'waterwheel' | 'windmill' | 'hand_crank'): KineticProducer {
    let powerOutput = 2;
    if (type === 'waterwheel') powerOutput = 20; // Needs river flow >= 0.8 m/s (§10)
    else if (type === 'windmill') powerOutput = 15;

    const producer: KineticProducer = {
      id: `prod_${Date.now()}_${Math.random()}`,
      type,
      powerOutput
    };
    this.producers.push(producer);
    this.evaluateNetwork();
    return producer;
  }

  public addConsumer(type: 'mill' | 'sawmill' | 'lift' | 'sprinkler' | 'auto_feeder'): KineticConsumer {
    let powerRequired = 2;
    if (type === 'mill') powerRequired = 10;
    else if (type === 'sawmill') powerRequired = 15;
    else if (type === 'lift') powerRequired = 8;

    const consumer: KineticConsumer = {
      id: `cons_${Date.now()}_${Math.random()}`,
      type,
      powerRequired,
      isActive: false
    };
    this.consumers.push(consumer);
    this.evaluateNetwork();
    return consumer;
  }

  // Evaluates network: active power satisfies connected consumers
  public evaluateNetwork(): { totalPower: number; demand: number; consumersPowered: number } {
    const totalPower = this.producers.reduce((sum, p) => sum + p.powerOutput, 0);
    let remaining = totalPower;
    let poweredCount = 0;

    for (const consumer of this.consumers) {
      if (remaining >= consumer.powerRequired) {
        consumer.isActive = true;
        remaining -= consumer.powerRequired;
        poweredCount++;
      } else {
        consumer.isActive = false;
      }
    }

    const demand = this.consumers.reduce((sum, c) => sum + c.powerRequired, 0);
    return { totalPower, demand, consumersPowered: poweredCount };
  }
}
